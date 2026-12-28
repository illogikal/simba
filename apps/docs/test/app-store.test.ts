import { describe, expect, test } from "bun:test";
// @ts-expect-error Imba module
import { createAppStore, STORAGE_KEYS } from "../src/app.store.imba";
import { GUIDES, guideAt } from "../src/docs/guides";
import { createPlayground } from "../src/docs/playground";
import { loadAllDocs } from "../src/docs/registry";

describe("the site's route", () => {
	test("a component's page", () => {
		const app = createAppStore(null);
		app.route.went("/components/button");
		expect(app.route.docId).toBe("button");
		expect(app.route.guide).toBe(null);
		expect(app.route.isHome).toBe(false);
		expect(app.route.isUnknown).toBe(false);
	});

	test("a guide's page", () => {
		const app = createAppStore(null);
		app.route.went("/theme");
		expect(app.route.docId).toBe("");
		expect(app.route.guide?.key).toBe("guides.theme");
		expect(app.route.isUnknown).toBe(false);
	});

	test("home, by either spelling", () => {
		const app = createAppStore(null);
		for (const path of ["/", ""]) {
			app.route.went(path);
			expect(app.route.isHome).toBe(true);
			expect(app.route.isUnknown).toBe(false);
		}
	});

	test("somewhere that is nothing at all", () => {
		const app = createAppStore(null);
		app.route.went("/nowhere");
		expect(app.route.docId).toBe("");
		expect(app.route.guide).toBe(null);
		expect(app.route.isHome).toBe(false);
		expect(app.route.isUnknown).toBe(true);
	});

	test("nothing passed is treated as the empty path, not as the word", () => {
		const app = createAppStore(null);
		app.route.went(undefined);
		expect(app.route.path).toBe("");
		app.route.went(null);
		expect(app.route.path).toBe("");
	});

	// Every guide must be reachable: a path in the list that no loader answers would render
	// nothing, and one the store doesn't recognise would fall through to the not-found page.
	test("every guide in the list is recognised by the store", () => {
		const app = createAppStore(null);
		for (const guide of GUIDES) {
			app.route.went(guide.path);
			expect(app.route.guide?.path).toBe(guide.path);
			expect(app.route.isUnknown).toBe(false);
		}
	});
});

describe("the sidebar's filter", () => {
	test("what was typed, and the run to mark in a label", () => {
		const app = createAppStore(null);
		app.nav.typed("  Butt  ");
		expect(app.nav.query).toBe("  Butt  ");
		expect(app.nav.highlight).toBe("Butt");
	});

	test("clearing it", () => {
		const app = createAppStore(null);
		app.nav.typed("table");
		app.nav.clear();
		expect(app.nav.query).toBe("");
		expect(app.nav.highlight).toBe("");
	});

	test("nothing typed is the empty string, not the word", () => {
		const app = createAppStore(null);
		app.nav.typed(undefined);
		expect(app.nav.query).toBe("");
	});
});

describe("the store's shape", () => {
	// A `reset` on the root would clear every slice at once. Nothing needs that, and something
	// would eventually call it by mistake, so the root is deliberately without `storeActions`.
	test("the root has no reset", () => {
		const app = createAppStore(null);
		expect((app as { reset?: unknown }).reset).toBeUndefined();
		// the slices keep theirs
		expect(typeof app.nav.reset).toBe("function");
	});

	// Two stores must not share state: the singleton is for the site, tests get their own.
	test("each store is its own", () => {
		const one = createAppStore(null);
		const two = createAppStore(null);
		one.nav.typed("button");
		expect(two.nav.query).toBe("");
	});
});

describe("the guide list", () => {
	test("guideAt finds one, and answers null for anything else", () => {
		expect(guideAt("/variables")?.key).toBe("guides.variables");
		expect(guideAt("/components/button")).toBe(null);
		expect(guideAt("")).toBe(null);
	});

	test("no two guides share a path", () => {
		const paths = GUIDES.map((guide) => guide.path);
		expect(new Set(paths).size).toBe(paths.length);
	});
});

describe("the language slice", () => {
	test("where it starts, and going somewhere else", () => {
		const app = createAppStore(null);
		expect(app.i18n.locale).toBe("en");
		app.i18n.wentTo("de");
		expect(app.i18n.locale).toBe("de");
		app.i18n.wentTo(undefined);
		expect(app.i18n.locale).toBe("en"); // not the word "undefined"
	});

	test("which languages have arrived", () => {
		const app = createAppStore(null);
		expect(app.i18n.has("en")).toBe(true); // English is in the bundle
		expect(app.i18n.has("ja")).toBe(false);
		app.i18n.arrived("ja");
		app.i18n.arrived("ja");
		expect(app.i18n.has("ja")).toBe(true);
		expect(app.i18n.languages.filter((c: string) => c === "ja").length).toBe(1);
	});

	test("an edit, found by the language in use", () => {
		const app = createAppStore(null);
		app.i18n.edit("en", "app.home.why", "Why simba", "Why this exists");
		expect(app.i18n.textFor("app.home.why")).toBe("Why simba");
		app.i18n.wentTo("de");
		expect(app.i18n.textFor("app.home.why")).toBe(null); // the edit was to English
	});

	test("editing the same key again keeps when it started", async () => {
		const app = createAppStore(null);
		app.i18n.edit("en", "a.b", "first", "source");
		const made = app.i18n.at("en", "a.b");
		const began = made.createdAt;
		await Bun.sleep(2);
		app.i18n.edit("en", "a.b", "second", "source");
		expect(app.i18n.at("en", "a.b").createdAt).toBe(began);
		expect(app.i18n.at("en", "a.b").updatedAt).toBeGreaterThan(began);
		expect(app.i18n.textFor("a.b")).toBe("second");
	});

	test("forgetting one, and clearing a language", () => {
		const app = createAppStore(null);
		app.i18n.edit("en", "a", "one", "s");
		app.i18n.edit("de", "a", "eins", "s");
		app.i18n.forget("en", "a");
		expect(app.i18n.at("en", "a")).toBe(null);
		expect(app.i18n.at("de", "a")).not.toBe(null);
		app.i18n.edit("en", "b", "two", "s");
		app.i18n.clear("en");
		expect(app.i18n.forLocale("en").length).toBe(0);
		expect(app.i18n.forLocale("de").length).toBe(1); // another language is untouched
		app.i18n.clear();
		expect(app.i18n.forLocale("de").length).toBe(0);
	});

	test("what a language's edits amount to", () => {
		const app = createAppStore(null);
		expect(app.i18n.metaFor("en")).toEqual({ count: 0, createdAt: 0, updatedAt: 0 });
		app.i18n.edit("en", "a", "one", "s");
		app.i18n.edit("en", "b", "two", "s");
		const meta = app.i18n.metaFor("en");
		expect(meta.count).toBe(2);
		expect(meta.createdAt).toBeGreaterThan(0);
		expect(meta.updatedAt).toBeGreaterThanOrEqual(meta.createdAt);
	});

	// The hash answers one question: has the text this was written against moved since?
	test("an edit goes stale when its source changes", () => {
		const app = createAppStore(null);
		app.i18n.edit("de", "greeting", "Hallo", "Hello");
		const unchanged = (key: string) => (key === "greeting" ? "Hello" : "");
		expect(app.i18n.staleIn("de", unchanged)).toEqual([]);
		const reworded = (key: string) => (key === "greeting" ? "Hello there" : "");
		const stale = app.i18n.staleIn("de", reworded);
		expect(stale.length).toBe(1);
		expect(stale[0].override.key).toBe("greeting");
		expect(stale[0].now).toBe("Hello there");
	});

	test("an edit written against nothing is never called stale", () => {
		const app = createAppStore(null);
		app.i18n.edit("de", "greeting", "Hallo", "");
		expect(app.i18n.staleIn("de", () => "anything at all")).toEqual([]);
	});
});

describe("what persists, and what does not", () => {
	function memory(seed: Record<string, string> = {}) {
		const items = { ...seed };
		return {
			items,
			getItem: (key: string) => items[key] ?? null,
			setItem: (key: string, value: string) => {
				items[key] = value;
			},
		};
	}

	test("the language and its edits come back", () => {
		const held = memory();
		const app = createAppStore(held);
		app.i18n.wentTo("es");
		app.i18n.edit("es", "a.b", "hola", "hello");
		const again = createAppStore(held);
		expect(again.i18n.locale).toBe("es");
		expect(again.i18n.textFor("a.b")).toBe("hola");
		expect(again.i18n.at("es", "a.b").source).toBe(app.i18n.at("es", "a.b").source);
	});

	// `loaded` is this page's memory, not the visitor's choice. Saved and restored it would claim
	// a language was ready that i18n-js had never been given.
	test("which languages have arrived does not", () => {
		const held = memory();
		const app = createAppStore(held);
		app.i18n.arrived("ja");
		app.i18n.wentTo("ja"); // a persistable change, so there is a snapshot to inspect
		expect(app.i18n.has("ja")).toBe(true);
		expect(held.items[STORAGE_KEYS.i18n]).toContain('"locale":"ja"');
		const again = createAppStore(held);
		expect(again.i18n.has("ja")).toBe(false); // the language was not fetched in this page
		expect(again.i18n.has("en")).toBe(true);
		expect(again.i18n.locale).toBe("ja"); // but the choice of language did come back
		expect(held.items[STORAGE_KEYS.i18n]).not.toContain("loaded");
	});

	// One watcher per slice: a change to one must not write another's key.
	test("the route and the filter are not saved at all", () => {
		const held = memory();
		const app = createAppStore(held);
		app.route.went("/theme");
		app.nav.typed("button");
		expect(Object.keys(held.items)).toEqual([]);
	});

	test("a filter keystroke does not rewrite the language slice", () => {
		const held = memory();
		const app = createAppStore(held);
		app.i18n.edit("en", "a", "one", "s");
		const afterEdit = held.items[STORAGE_KEYS.i18n];
		let writes = 0;
		const counting = {
			getItem: held.getItem,
			setItem: (key: string, value: string) => {
				writes += 1;
				held.items[key] = value;
			},
		};
		const watched = createAppStore(counting);
		writes = 0;
		watched.nav.typed("tab");
		watched.route.went("/data");
		expect(writes).toBe(0);
		expect(held.items[STORAGE_KEYS.i18n]).toBe(afterEdit);
	});

	test("nothing is written when there is no storage", () => {
		const app = createAppStore(null);
		expect(() => {
			app.i18n.wentTo("de");
			app.i18n.edit("de", "a", "eins", "one");
		}).not.toThrow();
	});
});

describe("the stage's inspection aids", () => {
	test("both start off and toggle", () => {
		const app = createAppStore(null);
		expect(app.tools.outline).toBe(false);
		expect(app.tools.measure).toBe(false);
		expect(app.tools.any).toBe(false);
		app.tools.toggleOutline();
		expect(app.tools.outline).toBe(true);
		expect(app.tools.any).toBe(true);
		app.tools.toggleOutline();
		expect(app.tools.outline).toBe(false);
	});

	test("the depth walks up and stops at the innermost going down", () => {
		const app = createAppStore(null);
		app.tools.upOne();
		app.tools.upOne();
		expect(app.tools.up).toBe(2);
		app.tools.downOne();
		expect(app.tools.up).toBe(1);
		app.tools.downOne();
		app.tools.downOne();
		expect(app.tools.up).toBe(0);
	});

	test("turning measure off forgets the depth", () => {
		const app = createAppStore(null);
		app.tools.toggleMeasure();
		app.tools.upOne();
		app.tools.toggleMeasure();
		expect(app.tools.up).toBe(0);
	});

	// A habit, not a document: it survives a page change because the store is a singleton, and
	// starts clean on a reload because the slice is not in STORAGE_KEYS.
	test("nothing about the tools is saved", () => {
		const held: Record<string, string> = {};
		const storage = {
			getItem: (key: string) => held[key] ?? null,
			setItem: (key: string, value: string) => {
				held[key] = value;
			},
		};
		const app = createAppStore(storage);
		app.tools.toggleOutline();
		app.tools.toggleMeasure();
		expect(Object.keys(held).some((key) => key.includes("tool"))).toBe(false);
		expect(createAppStore(storage).tools.outline).toBe(false);
	});
});

describe("the palette", () => {
	function memory(seed: Record<string, string> = {}) {
		const items = { ...seed };
		return {
			items,
			getItem: (key: string) => items[key] ?? null,
			setItem: (key: string, value: string) => {
				items[key] = value;
			},
		};
	}

	test("a color is added once however many times it is offered", () => {
		const app = createAppStore(null);
		app.colors.add("#ff0000ff");
		app.colors.add("#ff0000ff");
		expect(app.colors.palette.slice()).toEqual(["#ff0000ff"]);
		expect(app.colors.count).toBe(1);
		expect(app.colors.has("#ff0000ff")).toBe(true);
	});

	test("it comes back, and in the shape the color studio already wrote", () => {
		const held = memory();
		const app = createAppStore(held);
		app.colors.add("#ff0000ff");
		// a bare array under the studio's own key, not { palette: [...] }, so a reader moving
		// between a build with this slice and one without keeps their colors either way
		expect(JSON.parse(held.items[STORAGE_KEYS.colors] ?? "null")).toEqual(["#ff0000ff"]);
		expect(createAppStore(held).colors.palette.slice()).toEqual(["#ff0000ff"]);
	});

	// The key held a bare array before the palette was a slice of this store.
	test("a palette saved by the old color studio is read", () => {
		const held = memory({ [STORAGE_KEYS.colors]: JSON.stringify(["#ff0000ff", "#0000ffff"]) });
		expect(createAppStore(held).colors.palette.slice()).toEqual(["#ff0000ff", "#0000ffff"]);
	});

	test("rubbish in that key is passed over rather than thrown", () => {
		expect(createAppStore(memory({ [STORAGE_KEYS.colors]: "{" })).colors.palette.length).toBe(0);
		// an array with something in it that is not a color
		const mixed = memory({ [STORAGE_KEYS.colors]: JSON.stringify(["#ff0000ff", 7, null]) });
		expect(createAppStore(mixed).colors.palette.slice()).toEqual(["#ff0000ff"]);
	});

	test("reading storage that throws outright leaves an empty palette", () => {
		const blocked = {
			getItem: () => {
				throw new DOMException("denied", "SecurityError");
			},
			setItem: () => {},
		};
		expect(() => createAppStore(blocked)).not.toThrow();
		expect(createAppStore(blocked).colors.palette.length).toBe(0);
	});
});

describe("what the playground was last set to", () => {
	test("a snapshot is remembered per component and read back", () => {
		const app = createAppStore(null);
		app.specs.remember("button", { variant: "accent", size: "L" });
		expect(app.specs.at("button")).toEqual({ variant: "accent", size: "L" });
		expect(app.specs.at("checkbox")).toBe(null);
	});

	// A reset should leave no trace to hydrate from, rather than an empty object that looks like
	// remembered state and is not.
	test("an empty snapshot forgets rather than remembering nothing", () => {
		const app = createAppStore(null);
		app.specs.remember("button", { variant: "accent" });
		app.specs.remember("button", {});
		expect(app.specs.at("button")).toBe(null);
	});

	test("forgetting one and forgetting all", () => {
		const app = createAppStore(null);
		app.specs.remember("button", { size: "L" });
		app.specs.remember("checkbox", { size: "S" });
		app.specs.forget("button");
		expect(app.specs.at("button")).toBe(null);
		expect(app.specs.at("checkbox")).toEqual({ size: "S" });
		app.specs.forgetAll();
		expect(app.specs.at("checkbox")).toBe(null);
	});

	test("they come back after a reload", () => {
		const items: Record<string, string> = {};
		const storage = {
			getItem: (key: string) => items[key] ?? null,
			setItem: (key: string, value: string) => {
				items[key] = value;
			},
		};
		const app = createAppStore(storage);
		app.specs.remember("button", { variant: "accent" });
		expect(createAppStore(storage).specs.at("button")).toEqual({ variant: "accent" });
	});
});

describe("hydrating a playground", () => {
	// The order is the thing worth holding down: a shared link has to beat remembered state, or a
	// link to this site stops meaning what it says.
	test("the URL wins over what was remembered, which wins over the defaults", async () => {
		const spec = (await loadAllDocs()).find((d) => d.id === "button");
		if (!spec) throw new Error("no button spec");
		const defaults = createPlayground(spec);
		const remembered = createPlayground(spec, "", { size: "L" });
		expect(remembered.value("size")).toBe("L");
		expect(defaults.value("size")).not.toBe("L");
		// the same remembered state, with the query asking for something else
		const linked = createPlayground(spec, "size=S", { size: "L" });
		expect(linked.value("size")).toBe("S");
	});

	test("only what differs from the defaults is remembered", async () => {
		const spec = (await loadAllDocs()).find((d) => d.id === "button");
		if (!spec) throw new Error("no button spec");
		const playground = createPlayground(spec);
		// nothing touched: nothing to remember, which app.specs.remember reads as "forget this"
		expect(playground.remembered).toEqual({});
		playground.set("size", "L");
		expect(playground.remembered).toEqual({ size: "L" });
		playground.setMod("--mod-button-min-width", "200px");
		expect(playground.remembered["--mods"]).toEqual({ "--mod-button-min-width": "200px" });
	});

	// A snapshot saved months ago may name a prop that has since been renamed or removed, or hold
	// a value that is no longer allowed. It should cost those props, not the page.
	test("a stale snapshot does not throw", async () => {
		const spec = (await loadAllDocs()).find((d) => d.id === "button");
		if (!spec) throw new Error("no button spec");
		let playground: ReturnType<typeof createPlayground> | undefined;
		expect(() => {
			playground = createPlayground(spec, "", {
				noSuchPropAnyMore: "whatever",
				size: "XXXL",
				"--mods": { "--mod-button-min-width": "200px" },
			});
		}).not.toThrow();
		// the prop that no longer exists and the value that no longer fits are both passed over
		expect(playground?.value("size")).not.toBe("XXXL");
		// and what still fits is kept
		expect(playground?.modMap["--mod-button-min-width"]).toBe("200px");
	});

	test("a reset leaves nothing to hydrate from next time", async () => {
		const spec = (await loadAllDocs()).find((d) => d.id === "button");
		if (!spec) throw new Error("no button spec");
		const playground = createPlayground(spec, "", { size: "L" });
		playground.reset();
		expect(playground.remembered).toEqual({});
	});
});
