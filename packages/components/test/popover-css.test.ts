/**
 * A guard on one Imba compiler behaviour that is invisible in the source and breaks every
 * overlay in the library at once.
 *
 * Writing `inset:` in a rule tells Imba the element is being positioned, and it rewrites a
 * `position` in that same rule to `absolute` — including one written before it, and including
 * one marked `@important`. A popover placed in *viewport* coordinates but positioned in
 * *document* coordinates opens scrollY pixels away from its trigger, so on any scrolled page
 * the menu, the list or the calendar lands off the top of the screen.
 *
 * Nothing in the source shows it: the file plainly says `position: fixed`. These tests read
 * the compiled CSS instead, where it is plain.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { compile } from "imba/compiler";

const src = (path: string) => resolve(import.meta.dir, "..", path);

const cssOf = (path: string) => {
	const file = readFileSync(src(path), "utf8");
	const result = compile(file, { sourcePath: path, platform: "browser" }) as {
		js: string;
		css?: string;
		errors?: unknown[];
	};
	expect(result.errors ?? []).toEqual([]);
	// the css comes back inside the compiled module, so the js is what is searched
	return result.css && result.css.length > 0 ? result.css : result.js;
};

describe("the shared popover styles", () => {
	test("the popup is positioned against the viewport, not the document", () => {
		const css = cssOf("src/lib/popover.styles.imba");
		const rule = css.slice(css.indexOf(".spectrum-Popup:not"));
		expect(rule).toContain("position: fixed");
		expect(rule.slice(0, rule.indexOf("}"))).not.toContain("position: absolute");
	});

	test("the four edges are released, so a placed popup is not stretched by the browser", () => {
		const css = cssOf("src/lib/popover.styles.imba");
		const rule = css.slice(css.indexOf(".spectrum-Popup:not")).split("}")[0];
		for (const edge of ["top", "right", "bottom", "left"]) {
			expect(rule, edge).toContain(`${edge}: auto`);
		}
	});

	test("`inset` is what rewrites `position`, and it is kept out of the shared file", () => {
		// the behaviour itself, so this test still means something if Imba ever changes it
		const withInset = compile("global css .a\n\tposition: fixed\n\tinset: auto\n", {
			sourcePath: "x.imba",
			platform: "browser",
		}) as { js: string };
		const withLonghands = compile(
			"global css .a\n\tposition: fixed\n\ttop: auto\n\tright: auto\n\tbottom: auto\n\tleft: auto\n",
			{ sourcePath: "x.imba", platform: "browser" },
		) as { js: string };
		expect(withInset.js).toContain("position: absolute");
		expect(withLonghands.js).toContain("position: fixed");
		expect(readFileSync(src("src/lib/popover.styles.imba"), "utf8")).not.toMatch(/^\s*inset:/m);
	});

	test("the popup animates, with Spectrum's own hooks", () => {
		const css = cssOf("src/lib/popover.styles.imba");
		// the duration an app would reach for, read before the token behind it, as Spectrum does
		expect(css).toContain("--mod-overlay-animation-duration");
		expect(css).toContain("--spectrum-animation-duration-100");
		expect(css).toContain("--mod-popover-animation-distance");
		// the open state is a class, because `:popover-open` flips with `display` and so has
		// nothing to animate from
		expect(css).toContain(".spectrum-Popup.is-open");
		expect(css).toContain("prefers-reduced-motion");
	});

	test("`@popover-open` is a class selector in Imba, so no file may rely on it", () => {
		// the behaviour: it compiles to `.\@popover-open`, which nothing ever carries. Three
		// components had entry animations hung off it and none of them had ever run.
		const compiled = compile("global css .a@popover-open\n\topacity: 1\n", {
			sourcePath: "x.imba",
			platform: "browser",
		}) as { js: string };
		expect(compiled.js).not.toContain(":popover-open {");
		expect(compiled.js).toContain("@popover-open");

		for (const component of ["action-menu", "combo-box", "date-picker"]) {
			const styles = readFileSync(src(`src/components/${component}/${component}.styles.imba`), "utf8");
			expect(styles, component).not.toContain("@popover-open");
		}
	});

	test("no component opens or places a popup of its own any more", () => {
		// Every overlay is a <Popover>, which is the one copy of the top layer, the placement
		// maths and the listeners around it; a component that reached for lib/popover itself
		// would be a second copy, which is how the bug got in the first time.
		for (const component of ["action-menu", "combo-box", "date-picker"]) {
			const tag = readFileSync(src(`src/components/${component}/${component}.imba`), "utf8");
			expect(tag, component).toContain("<Popover");
			expect(tag, component).not.toContain("lib/popover'");
			expect(tag, component).not.toContain("placePopover");
			expect(tag, component).not.toContain("spectrum-Popup");
			const styles = readFileSync(src(`src/components/${component}/${component}.styles.imba`), "utf8");
			const local = styles.slice(styles.indexOf("# ==== Local styles"));
			expect(local, component).not.toMatch(/^\s*position: fixed$/m);
		}
		// the Popover itself is the exception: it is where all of that lives
		const popover = readFileSync(src("src/components/popover/popover.imba"), "utf8");
		expect(popover).toContain("lib/popover'");
		expect(popover).toContain("spectrum-Popup");
	});
});
