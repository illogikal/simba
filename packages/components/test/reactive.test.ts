import { afterEach, describe, expect, test } from "bun:test";
import { getSnapshot, types } from "mobx-state-tree";
import { connectProps, connectStore, field, reactive, storeActions, storeWarnings } from "../src/lib/store-tag";

/**
 * `reactive` and `connectStore` replace `render` and `unmount` on a prototype. Applied twice they
 * would wrap their own wrapper, so each marks the prototype and refuses the second time — the
 * failure that guard prevents is a tag rendering twice for one change, which looks like a
 * performance problem rather than a bug.
 */

const Counter = types
	.model("ReactiveTestStore", { n: types.optional(types.number, 0) })
	.actions((store) => ({ ...storeActions(store) }));

/** Stands in for an Imba tag: a prototype with `render` and `unmount`, nothing else. */
function fakeTag(name: string, render: () => unknown) {
	// Only counters as fields: a field named `render` would shadow the prototype's method on
	// every instance, and the wrapping would never be reached.
	const Tag = class {
		renders = 0;
		unmounts = 0;
	} as unknown as {
		new (): unknown;
		prototype: Record<string, unknown>;
		name: string;
	};
	Object.defineProperty(Tag, "name", { value: name });
	Tag.prototype.render = function (this: { renders: number }) {
		this.renders += 1;
		return render.call(this);
	};
	Tag.prototype.unmount = function (this: { unmounts: number }) {
		this.unmounts += 1;
	};
	return Tag;
}

/** Counts `imba.commit()` calls while `body` runs, then puts back whatever was there. */
function commits(body: () => void): number {
	const had = (globalThis as { imba?: unknown }).imba;
	let count = 0;
	(globalThis as { imba?: unknown }).imba = { commit: () => (count += 1) };
	try {
		body();
	} finally {
		(globalThis as { imba?: unknown }).imba = had;
	}
	return count;
}

afterEach(() => {
	delete (globalThis as { imba?: unknown }).imba;
});

describe("reactive", () => {
	test("applying it twice leaves the first wrapping in place", () => {
		const Tag = fakeTag("Twice", () => "x");
		reactive(Tag);
		const wrapped = Tag.prototype.render;
		const wrappedUnmount = Tag.prototype.unmount;
		reactive(Tag);
		expect(Tag.prototype.render).toBe(wrapped);
		expect(Tag.prototype.unmount).toBe(wrappedUnmount);
	});

	test("the tag's own render still runs, once per call", () => {
		const Tag = fakeTag("Once", () => "x");
		reactive(Tag);
		reactive(Tag);
		const tag = new Tag() as { render(): unknown; renders: number };
		expect(tag.render()).toBe("x");
		expect(tag.renders).toBe(1);
	});

	test("a change to something the render read asks for one redraw", () => {
		const store = Counter.create({});
		const Tag = fakeTag("Reads", function (this: unknown) {
			return store.n;
		});
		reactive(Tag);
		const tag = new Tag() as { render(): unknown };
		const drawn = commits(() => {
			tag.render();
			store.set("n", 1);
		});
		expect(drawn).toBe(1);
	});

	test("applied twice, one change is still one redraw", () => {
		const store = Counter.create({});
		const Tag = fakeTag("ReadsTwice", function (this: unknown) {
			return store.n;
		});
		reactive(Tag);
		reactive(Tag);
		const tag = new Tag() as { render(): unknown };
		const drawn = commits(() => {
			tag.render();
			store.set("n", 1);
		});
		expect(drawn).toBe(1);
	});

	test("a change to something it did not read asks for nothing", () => {
		const read = Counter.create({});
		const ignored = Counter.create({});
		const Tag = fakeTag("ReadsOne", function (this: unknown) {
			return read.n;
		});
		reactive(Tag);
		const tag = new Tag() as { render(): unknown };
		const drawn = commits(() => {
			tag.render();
			ignored.set("n", 1);
		});
		expect(drawn).toBe(0);
	});

	test("the tag's own unmount still runs, and stops the watching", () => {
		const store = Counter.create({});
		const Tag = fakeTag("Unmounts", function (this: unknown) {
			return store.n;
		});
		reactive(Tag);
		const tag = new Tag() as { render(): unknown; unmount(): void; unmounts: number };
		const drawn = commits(() => {
			tag.render();
			tag.unmount();
			store.set("n", 1);
		});
		expect(tag.unmounts).toBe(1);
		expect(drawn).toBe(0);
	});

	test("it adds no properties of the store's own", () => {
		const Tag = fakeTag("Bare", () => "x");
		const before = Object.getOwnPropertyNames(Tag.prototype).sort();
		reactive(Tag);
		expect(Object.getOwnPropertyNames(Tag.prototype).sort()).toEqual(before);
		expect("store" in Tag.prototype).toBe(false);
		expect("n" in Tag.prototype).toBe(false);
	});

	test("a tag with no render of its own is left alone", () => {
		const Tag = class {};
		expect(() => reactive(Tag)).not.toThrow();
		expect(Object.hasOwn(Tag.prototype, "render")).toBe(false);
	});

	// A subclass declaring its own render shadows the base's wrapped one, so it must still be
	// wrapped; the mark is read as an own property for exactly this reason.
	test("a subclass with its own render is wrapped too", () => {
		const Base = fakeTag("Base", () => "base");
		reactive(Base);
		const Sub = { prototype: Object.create(Base.prototype) as Record<string, unknown>, name: "Sub" };
		Sub.prototype.render = function (this: { renders: number }) {
			this.renders += 1;
			return "sub";
		};
		const own = Sub.prototype.render;
		reactive(Sub);
		expect(Sub.prototype.render).not.toBe(own);
		// the base's mark is visible through the chain, but only its own stops a class
		expect(Object.hasOwn(Sub.prototype, "render")).toBe(true);
	});
});

describe("connectStore keeps its own guard", () => {
	test("applying it twice leaves the first wrapping in place", () => {
		const Tag = fakeTag("Connected", function (this: { store: { n: number } }) {
			return this.store.n;
		});
		connectStore(Tag, Counter);
		const render = Tag.prototype.render;
		const mount = Tag.prototype.mount;
		connectStore(Tag, Counter);
		expect(Tag.prototype.render).toBe(render);
		expect(Tag.prototype.mount).toBe(mount);
	});

	test("it still gives the tag a store and a property per field", () => {
		const Tag = fakeTag("WithStore", function (this: { store: { n: number } }) {
			return this.store.n;
		});
		connectStore(Tag, Counter);
		const tag = new Tag() as { store: { n: number }; n: number };
		expect(tag.store.n).toBe(0);
		tag.n = 4;
		expect(tag.store.n).toBe(4);
	});

	test("reactive before connectStore does not stop the store being added", () => {
		const Tag = fakeTag("BothWays", function (this: { store: { n: number } }) {
			return this.store.n;
		});
		reactive(Tag);
		connectStore(Tag, Counter);
		const tag = new Tag() as { store: { n: number }; n: number };
		expect(tag.store.n).toBe(0);
		tag.n = 2;
		expect(tag.store.n).toBe(2);
	});
});

describe("the value-field guard", () => {
	/**
	 * Collects what `storeWarnings` would print while `body` runs.
	 *
	 * It turns the warnings on itself rather than trusting the setting it finds: `stores.test.ts`
	 * and `server-render.test.ts` both switch them off at module level, and one `bun test` run
	 * shares the module between every file, so this read `false` in a full run and passed only
	 * when the file was run alone.
	 */
	function warnings(body: () => void): string[] {
		const said: string[] = [];
		const wasEnabled = storeWarnings.enabled;
		const had = console.warn;
		storeWarnings.enabled = true;
		console.warn = (message: string) => said.push(message);
		try {
			body();
		} finally {
			console.warn = had;
			storeWarnings.enabled = wasEnabled;
		}
		return said;
	}

	function guardedTag(name: string) {
		const Tag = fakeTag(name, function (this: { store: { n: number } }) {
			return this.store.n;
		});
		connectStore(Tag, Counter, ["n"]);
		return new Tag() as { n: number; store: { n: number; set(k: string, v: unknown): boolean } };
	}

	test("the first value from a prop is not a clobber", () => {
		const said = warnings(() => {
			guardedTag("First").n = 7;
		});
		expect(said).toEqual([]);
	});

	test("a prop re-applying what it already applied says nothing", () => {
		const tag = guardedTag("Same");
		const said = warnings(() => {
			tag.n = 3;
			tag.n = 3;
			tag.n = 3;
		});
		expect(said).toEqual([]);
	});

	// The controlled pattern: the component writes, the page hears about it and passes the same
	// value back. The store has moved on from what the prop last wrote, but it agrees with what
	// the prop is writing now, so page and component do not actually disagree.
	test("the page echoing back what the component reported says nothing", () => {
		const tag = guardedTag("Echo");
		const said = warnings(() => {
			tag.n = 0; // the page's first render
			tag.store.set("n", 5); // the component, because someone used it
			tag.n = 5; // the page, having heard about it
		});
		expect(said).toEqual([]);
	});

	test("a prop overwriting what the component put there is reported", () => {
		const tag = guardedTag("Clobber");
		const said = warnings(() => {
			tag.n = 0;
			tag.store.set("n", 5); // someone typed
			tag.n = 9; // the page disagrees, and wins
		});
		expect(said.length).toBe(1);
		expect(said[0]).toContain("Clobber.n");
		expect(said[0]).toContain("9");
		expect(said[0]).toContain("5");
	});

	test("a field the component never declared is nobody's business", () => {
		const Tag = fakeTag("Unguarded", function (this: { store: { n: number } }) {
			return this.store.n;
		});
		connectStore(Tag, Counter); // no values named
		const tag = new Tag() as { n: number; store: { set(k: string, v: unknown): boolean } };
		const said = warnings(() => {
			tag.n = 0;
			tag.store.set("n", 5);
			tag.n = 9;
		});
		expect(said).toEqual([]);
	});

	test("two tags do not share what their props wrote", () => {
		const Tag = fakeTag("Shared", function (this: { store: { n: number } }) {
			return this.store.n;
		});
		connectStore(Tag, Counter, ["n"]);
		const one = new Tag() as { n: number };
		const two = new Tag() as { n: number };
		const said = warnings(() => {
			one.n = 1;
			two.n = 2; // its own first write, not a clobber of one's
		});
		expect(said).toEqual([]);
	});
});

describe("connectProps, sharing connectStore's body", () => {
	function warnings(body: () => void): string[] {
		const said: string[] = [];
		const wasEnabled = storeWarnings.enabled;
		const had = console.warn;
		storeWarnings.enabled = true;
		console.warn = (message: string) => said.push(message);
		try {
			body();
		} finally {
			console.warn = had;
			storeWarnings.enabled = wasEnabled;
		}
		return said;
	}

	const Plain = types
		.model("PlainStore", { gap: types.optional(types.number, 0) })
		.actions((s) => ({ ...storeActions(s) }));
	const WithView = types
		.model("ViewStore", { label: types.optional(types.string, "") })
		.views((s) => ({
			get role() {
				return s.label ? "region" : null;
			},
		}))
		.actions((s) => ({ ...storeActions(s) }));

	test("no store is made, and fields are kept on the tag", () => {
		const Tag = fakeTag("Plain", function (this: { gap: number }) {
			return this.gap;
		});
		connectProps(Tag, Plain);
		const tag = new Tag() as { gap: number; store: unknown };
		expect(tag.store).toBe(null);
		expect(tag.gap).toBe(0);
		tag.gap = 4;
		expect(tag.gap).toBe(4);
		expect(tag.store).toBe(null); // reading or writing a field must not conjure one
	});

	test("a value the field's type won't take is still reported", () => {
		const Tag = fakeTag("BadValue", function (this: { gap: number }) {
			return this.gap;
		});
		connectProps(Tag, Plain);
		const tag = new Tag() as { gap: unknown };
		const said = warnings(() => {
			tag.gap = "wide";
		});
		expect(said.length).toBe(1);
		expect(said[0]).toContain("PlainStore.gap");
		expect(tag.gap).toBe(0);
	});

	test("a store handed in takes over the fields", () => {
		const Tag = fakeTag("Given", function (this: { gap: number }) {
			return this.gap;
		});
		connectProps(Tag, Plain);
		const tag = new Tag() as { gap: number; store: { gap: number } | null };
		tag.gap = 2;
		const given = Plain.create({ gap: 9 });
		tag.store = given;
		expect(tag.gap).toBe(9); // the store's value, not the one kept on the tag
		tag.gap = 5;
		expect(given.gap).toBe(5); // and writing goes to the store
	});

	test("a model with no views says nothing", () => {
		const Tag = fakeTag("Quiet", () => "x");
		const said = warnings(() => {
			connectProps(Tag, Plain);
		});
		expect(said).toEqual([]);
	});

	// Box and Flex each had a `role` view their render could not reach, so the rule was written
	// twice in each. This is what says so.
	test("a model with a view the render cannot reach is reported", () => {
		const Tag = fakeTag("HasView", () => "x");
		const said = warnings(() => {
			connectProps(Tag, WithView);
		});
		expect(said.length).toBe(1);
		expect(said[0]).toContain("HasView");
		expect(said[0]).toContain("connectProps");
		expect(said[0]).toContain('"role"');
	});

	test("the same view through connectStore is fine, because the render can read it", () => {
		const Tag = fakeTag("ViewWithStore", function (this: { store: { role: string | null } }) {
			return this.store.role;
		});
		const said = warnings(() => {
			connectStore(Tag, WithView);
		});
		expect(said).toEqual([]);
		const tag = new Tag() as { label: string; store: { role: string | null } };
		tag.label = "Sidebar";
		expect(tag.store.role).toBe("region");
	});
});

describe("a component store as a page's field", () => {
	const TextLike = types
		.model("TextLike", {
			value: types.optional(types.string, ""),
			label: types.optional(types.string, ""),
			required: types.optional(types.boolean, false),
			disabled: types.optional(types.boolean, false),
			validation: types.optional(types.string, "neutral"),
			errorText: types.optional(types.string, ""),
		})
		.actions((self) => ({ ...storeActions(self) }));

	const Fields = types.model("Fields", {
		iban: field(TextLike, { label: "IBAN", required: true }),
		memo: field(TextLike, { label: "Memo" }),
	});

	test("the declared defaults are there from the start", () => {
		const fields = Fields.create({});
		expect(fields.iban.label).toBe("IBAN");
		expect(fields.iban.required).toBe(true);
		expect(fields.memo.label).toBe("Memo");
		expect(fields.memo.required).toBe(false);
	});

	test("only what was entered reaches a snapshot", () => {
		const fields = Fields.create({});
		fields.iban.set("value", "GB33BUKB20201555555555");
		fields.iban.set("disabled", true);
		fields.iban.set("errorText", "that is not an IBAN");
		expect(getSnapshot(fields).iban).toEqual({ value: "GB33BUKB20201555555555" });
	});

	// The trap this helper exists to carry: `types.optional(M, defaults)` applies its defaults only
	// when the field is ABSENT. After a reload the field is present — it has a value — so without
	// the preProcessor the declared label comes back empty.
	test("the defaults survive a round trip, though the field is present in the snapshot", () => {
		const fields = Fields.create({});
		fields.iban.set("value", "GB33");
		const saved = getSnapshot(fields);
		const again = Fields.create(saved);
		expect(again.iban.value).toBe("GB33");
		expect(again.iban.label).toBe("IBAN");
		expect(again.iban.required).toBe(true);
	});

	test("what was derived is not restored, so no stale error text flashes", () => {
		const fields = Fields.create({});
		fields.iban.set("value", "nope");
		fields.iban.set("validation", "invalid");
		fields.iban.set("errorText", "that is not an IBAN");
		const again = Fields.create(getSnapshot(fields));
		expect(again.iban.validation).toBe("neutral");
		expect(again.iban.errorText).toBe("");
	});

	// A persisted `disabled: true` left over from a request that finished days ago would come back
	// as a permanently dead control.
	test("a field disabled mid-request is not disabled after a reload", () => {
		const fields = Fields.create({});
		fields.iban.set("disabled", true);
		expect(Fields.create(getSnapshot(fields)).iban.disabled).toBe(false);
	});

	test("the list of what persists is the caller's", () => {
		const Both = types.model("Both", { pair: field(TextLike, {}, ["value", "label"]) });
		const both = Both.create({});
		both.pair.set("value", "v");
		both.pair.set("label", "l");
		both.pair.set("disabled", true);
		expect(getSnapshot(both).pair).toEqual({ value: "v", label: "l" });
	});

	test("a field nobody touched is a snapshot of just its empty value", () => {
		// `value` is in the list of what persists and it is present, so it is kept — at its
		// default, which is twelve bytes rather than the whole store
		expect(getSnapshot(Fields.create({})).memo).toEqual({ value: "" });
	});

	// Measured, because the twelve-times claim in the doc comment should be checkable. Note that
	// `getSnapshot` on the field itself is already the processed form, so the comparison has to be
	// against a bare store in the same state rather than against the same node twice.
	test("it is much smaller than the whole store", () => {
		const fields = Fields.create({});
		const entered = { value: "GB33BUKB20201555555555", validation: "invalid", errorText: "that is not an IBAN" };
		for (const [key, value] of Object.entries(entered)) fields.iban.set(key, value);
		const kept = JSON.stringify(getSnapshot(fields).iban).length;
		const whole = JSON.stringify(getSnapshot(TextLike.create({ label: "IBAN", required: true, ...entered }))).length;
		expect(kept).toBeLessThan(whole / 2);
	});

	// Better than throwing, and the reason this is worth a test: a snapshot saved months ago may
	// name a prop that has since been renamed or removed. It loads, the unknown key is passed over,
	// and the declared defaults still apply — so a stale save costs that key rather than the page.
	test("a snapshot naming a field the model no longer has still loads", () => {
		let fields: ReturnType<typeof Fields.create> | undefined;
		expect(() => {
			fields = Fields.create({ iban: { noSuchFieldAnyMore: 1 } } as never);
		}).not.toThrow();
		expect(fields?.iban.label).toBe("IBAN");
		expect(fields?.iban.value).toBe("");
	});
});
