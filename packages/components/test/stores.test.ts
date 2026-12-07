import { afterEach, describe, expect, test } from "bun:test";
import { getSnapshot, isStateTreeNode } from "mobx-state-tree";
import { ButtonStore, createButtonStore, internalPath } from "../src/components/button/button.imba";
import { createIconStore, setIconBaseUrl } from "../src/components/icon/icon.imba";
import { createProgressCircleStore } from "../src/components/progress-circle/progress-circle.imba";
import { connectStore, unwatchStore, watchStore } from "../src/lib/store-tag";

describe("ButtonStore", () => {
	test("is a mobx-state-tree model with Spectrum's defaults", () => {
		const store = ButtonStore.create();
		expect(isStateTreeNode(store)).toBe(true);
		expect(getSnapshot(store)).toEqual({
			variant: "accent",
			treatment: "fill",
			size: "M",
			staticColor: "none",
			label: "",
			icon: "",
			iconAfter: false,
			hideLabel: false,
			disabled: false,
			pending: false,
			pendingLabel: "pending",
			noWrap: false,
			href: "",
			target: "",
			type: "button",
		});
	});

	test("set accepts valid values, ignores invalid ones, and null restores the default", () => {
		const store = createButtonStore({ variant: "negative", size: "XXL", nope: 1 });
		expect(store.variant).toBe("negative");
		expect(store.size).toBe("M");
		expect(store.set("treatment", "outline")).toBe(true);
		expect(store.set("treatment", "dotted")).toBe(false);
		expect(store.set("disabled", "yes")).toBe(false);
		expect(store.treatment).toBe("outline");
		store.set("variant", null);
		expect(store.variant).toBe("accent");
		store.reset();
		expect(store.treatment).toBe("fill");
	});

	test("views derive what the tag renders", () => {
		const store = createButtonStore({ staticColor: "white", label: "Edit", icon: "Edit", hideLabel: true });
		expect(store.staticClass).toBe("spectrum-Button--staticWhite");
		expect(store.accessibleLabel).toBe("Edit");
		expect(store.showIconBefore).toBe(true);
		expect(store.inert).toBe(false);
		store.setPending(true);
		expect(store.inert).toBe(true);

		store.update({ href: "https://example.com", target: "_blank" });
		expect(store.isLink).toBe(true);
		expect(store.linkRel).toBe("noopener noreferrer");
		store.setDisabled(true);
		expect(store.isLink).toBe(false);
		expect(store.linkTarget).toBeNull();
	});
});

describe("IconStore", () => {
	const realFetch = globalThis.fetch;
	afterEach(() => {
		globalThis.fetch = realFetch;
		setIconBaseUrl("/icons");
	});

	test("loads the SVG for its name into volatile state", async () => {
		const requested: string[] = [];
		globalThis.fetch = (async (url: string) => {
			requested.push(url);
			return new Response(`<svg viewBox="0 0 20 20"><path d="M${url.length} 1" fill="red"/></svg>`);
		}) as any;
		setIconBaseUrl("https://icons.test");

		const store = createIconStore({ name: "Edit", size: "L" });
		expect(store.needsLoad).toBe(true);
		const icon = await store.load();
		expect(requested).toEqual(["https://icons.test/Edit.svg"]);
		expect(icon?.viewBox).toBe("0 0 20 20");
		expect(store.svg?.body).not.toContain("fill");
		expect(store.needsLoad).toBe(false);
		expect(getSnapshot(store)).toEqual({ name: "Edit", size: "L", label: "", flipRtl: false });
	});

	test("a load that finishes after the name changed is discarded", async () => {
		let release: () => void = () => {};
		globalThis.fetch = ((url: string) =>
			new Promise((resolve) => {
				release = () => resolve(new Response(`<svg viewBox="0 0 1 1"><g id="${url}"/></svg>`));
			})) as any;

		const store = createIconStore({ name: "Edit" });
		const first = store.load();
		store.set("name", "Delete");
		release();
		expect(await first).toBeNull();
		expect(store.svg).toBeNull();
		expect(store.needsLoad).toBe(true);
	});
});

describe("ProgressCircleStore", () => {
	test("indeterminate without a value; masks follow the value", () => {
		const store = createProgressCircleStore({ size: "L" });
		expect(store.isIndeterminate).toBe(true);
		expect(store.sizeClass).toBe("large");
		expect(store.mask1Style).toBe("");

		store.setValue(75);
		expect(store.isIndeterminate).toBe(false);
		expect(store.mask1Style).toBe("transform: rotate(180deg)");
		expect(store.mask2Style).toBe("transform: rotate(90deg)");
		store.setValue(150);
		expect(store.clamped).toBe(100);
	});
});

describe("connectStore", () => {
	class FakeTag {}
	connectStore(FakeTag, ButtonStore);

	test("attributes read and write the tag's own store", () => {
		const el = new FakeTag() as any;
		el.variant = "negative";
		el.size = "nope";
		expect(el.store.variant).toBe("negative");
		expect(el.size).toBe("M");
	});

	test("an external store carries the data, and changes to it re-render", () => {
		const el = new FakeTag() as any;
		const store = createButtonStore({ label: "Save" });
		el.store = store;
		expect(el.label).toBe("Save");

		let renders = 0;
		watchStore(el, () => renders++);
		store.setPending(true);
		expect(renders).toBe(1);

		const other = createButtonStore();
		el.store = other;
		store.set("label", "Old store");
		other.set("label", "New store");
		expect(renders).toBe(2);

		unwatchStore(el);
		other.set("label", "after unwatch");
		expect(renders).toBe(2);
	});
});

describe("Button internal links", () => {
	const o = "https://app.test";
	test("internalPath accepts app paths and same-origin URLs", () => {
		expect(internalPath("/docs", o)).toBe("/docs");
		expect(internalPath(" /a?b=1#c ", o)).toBe("/a?b=1#c");
		expect(internalPath("?tab=2", o)).toBe("/?tab=2");
		expect(internalPath("?tab=2", `${o}/docs/page?old=1`)).toBe("/docs/page?tab=2");
		expect(internalPath("?tab=2")).toBe("/?tab=2"); // no page URL (tests, server)
		expect(internalPath("https://app.test/x?y#z", o)).toBe("/x?y#z");
	});
	test("internalPath rejects everything else", () => {
		for (const h of [
			"",
			"//cdn.test/a",
			"https://other.test/x",
			"mailto:a@b.c",
			"tel:1",
			"#top",
			"docs",
			"javascript:alert(1)",
		])
			expect(internalPath(h, o)).toBeNull();
		expect(internalPath("https://app.test/x", undefined)).toBeNull();
	});
	test("isRoute only for same-tab, enabled internal links", () => {
		const s = createButtonStore({ href: "/docs" });
		expect(s.isRoute).toBe(true);
		expect(s.routePath).toBe("/docs");
		s.update({ target: "_blank" });
		expect(s.isRoute).toBe(false);
		s.update({ target: "_self" });
		expect(s.isRoute).toBe(true);
		s.update({ disabled: true });
		expect(s.isRoute).toBe(false);
		expect(createButtonStore({ href: "https://x.test" }).isRoute).toBe(false);
	});
});

describe("Button accessible name", () => {
	test("icon-only buttons and pending buttons get an explicit name; others use their content", () => {
		const name = (values: Record<string, unknown>) => createButtonStore(values).accessibleLabel;
		expect(name({ label: "Save" })).toBeNull();
		expect(name({ label: "Save", pending: true })).toBe("Save pending");
		expect(name({ label: "Edit", icon: "Edit", hideLabel: true })).toBe("Edit");
		expect(name({ icon: "Edit", hideLabel: true, pending: true })).toBe("Edit pending");
		expect(name({ label: "Guardar", pending: true, pendingLabel: "pendiente" })).toBe("Guardar pendiente");
		expect(name({ pending: true })).toBeNull(); // text in the tag's content: the content names it
	});
});
