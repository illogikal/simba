import { afterEach, describe, expect, test } from "bun:test";
import { getSnapshot, isStateTreeNode } from "mobx-state-tree";
import { ButtonStore, createButtonStore, internal_path } from "../src/components/button/button.imba";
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
			static_color: "none",
			label: "",
			icon: "",
			icon_after: false,
			hide_label: false,
			disabled: false,
			pending: false,
			no_wrap: false,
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
		const store = createButtonStore({ static_color: "white", label: "Edit", icon: "Edit", hide_label: true });
		expect(store.static_class).toBe("spectrum-Button--staticWhite");
		expect(store.accessible_label).toBe("Edit");
		expect(store.show_icon_before).toBe(true);
		expect(store.inert).toBe(false);
		store.setPending(true);
		expect(store.inert).toBe(true);

		store.update({ href: "https://example.com", target: "_blank" });
		expect(store.is_link).toBe(true);
		expect(store.link_rel).toBe("noopener noreferrer");
		store.setDisabled(true);
		expect(store.is_link).toBe(false);
		expect(store.link_target).toBeNull();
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
		expect(store.needs_load).toBe(true);
		const icon = await store.load();
		expect(requested).toEqual(["https://icons.test/Edit.svg"]);
		expect(icon?.viewBox).toBe("0 0 20 20");
		expect(store.svg?.body).not.toContain("fill");
		expect(store.needs_load).toBe(false);
		expect(getSnapshot(store)).toEqual({ name: "Edit", size: "L", label: "", flip_rtl: false });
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
		expect(store.needs_load).toBe(true);
	});
});

describe("ProgressCircleStore", () => {
	test("indeterminate without a value; masks follow the value", () => {
		const store = createProgressCircleStore({ size: "L" });
		expect(store.is_indeterminate).toBe(true);
		expect(store.size_class).toBe("large");
		expect(store.mask1_style).toBe("");

		store.setValue(75);
		expect(store.is_indeterminate).toBe(false);
		expect(store.mask1_style).toBe("transform: rotate(180deg)");
		expect(store.mask2_style).toBe("transform: rotate(90deg)");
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
	test("internal_path accepts app paths and same-origin URLs", () => {
		expect(internal_path("/docs", o)).toBe("/docs");
		expect(internal_path(" /a?b=1#c ", o)).toBe("/a?b=1#c");
		expect(internal_path("?tab=2", o)).toBe("/?tab=2");
		expect(internal_path("?tab=2", `${o}/docs/page?old=1`)).toBe("/docs/page?tab=2");
		expect(internal_path("?tab=2")).toBe("/?tab=2"); // no page URL (tests, server)
		expect(internal_path("https://app.test/x?y#z", o)).toBe("/x?y#z");
	});
	test("internal_path rejects everything else", () => {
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
			expect(internal_path(h, o)).toBeNull();
		expect(internal_path("https://app.test/x", undefined)).toBeNull();
	});
	test("is_route only for same-tab, enabled internal links", () => {
		const s = createButtonStore({ href: "/docs" });
		expect(s.is_route).toBe(true);
		expect(s.route_path).toBe("/docs");
		s.update({ target: "_blank" });
		expect(s.is_route).toBe(false);
		s.update({ target: "_self" });
		expect(s.is_route).toBe(true);
		s.update({ disabled: true });
		expect(s.is_route).toBe(false);
		expect(createButtonStore({ href: "https://x.test" }).is_route).toBe(false);
	});
});
