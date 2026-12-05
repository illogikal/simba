/**
 * Spectrum's CSS lives in Imba: each component has a `<name>.styles.imba` file generated
 * from its @spectrum-css package (tools/spectrum-to-imba.ts), and the tag's own rules are
 * `css` blocks in `<name>.imba`.
 */
import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { compile } from "imba/compiler";
import { collectedCss, imbaPlugin } from "../tools/imba-plugin";
import {
	convertDecl,
	convertSelector,
	cssToImba,
	expandTransition,
	generate,
	SOURCES,
} from "../tools/spectrum-to-imba";

const root = resolve(import.meta.dir, "..");

describe("spectrum → imba conversion", () => {
	test("pseudo-classes become Imba modifiers", () => {
		expect(convertSelector(".spectrum-Button:focus-visible:after,\n.spectrum-Button.is-focused:after")).toBe(
			".spectrum-Button@focus-visible@after, .spectrum-Button.is-focused@after",
		);
		expect(convertSelector(".a:hover:not(.b) > .c::before")).toBe(".a@hover@not(.b) > .c@before");
		expect(convertSelector(".a::-moz-focus-inner")).toBe(".a::-moz-focus-inner");
	});

	test("transition is written as longhands", () => {
		expect(expandTransition("opacity var(--d, 0.13s) ease-in-out, visibility 0s linear var(--d, 0.13s)")).toEqual([
			["transition-property", "opacity, visibility"],
			["transition-duration", "var(--d, 0.13s), 0s"],
			["transition-timing-function", "ease-in-out, linear"],
			["transition-delay", "0s, var(--d, 0.13s)"],
		]);
		// all four longhands even without a delay, so a later rule resets an earlier delay like the shorthand does
		expect(expandTransition("opacity 1s")).toContainEqual(["transition-delay", "0s"]);
	});

	test("color keywords Imba would rewrite are spelled as rgb()", () => {
		expect(convertDecl(["--x-color", "transparent"])).toEqual([["--x-color", "rgb(0 0 0 / 0%)"]]);
		expect(convertDecl(["border-color", "var(--a, transparent) white"])).toEqual([
			["border-color", "var(--a, rgb(0 0 0 / 0%)) rgb(255 255 255)"],
		]);
		expect(convertDecl(["--c", "var(--spectrum-transparent-white-800)"])).toEqual([
			["--c", "var(--spectrum-transparent-white-800)"],
		]);
	});

	test("inset avoids Imba's position:absolute alias; !important is refused", () => {
		expect(convertDecl(["inset", "0"])).toEqual([
			["inset-block", "0"],
			["inset-inline", "0"],
		]);
		expect(() => convertDecl(["color", "red !important"])).toThrow();
	});

	test("media queries and keyframes keep their rules", () => {
		const imba = cssToImba(
			"@media (hover: hover) { .a:hover { color: red; } } @keyframes spin { 0% { transform: rotate(0deg) } }",
		);
		expect(imba).toContain("global css @media(hover: hover)\n\t.a@hover\n\t\tcolor: red");
		expect(imba).toContain("global css @keyframes spin\n\t0%\n\t\ttransform: rotate(0deg)");
	});
});

describe("generated .styles.imba files", () => {
	for (const source of SOURCES) {
		test(`${source.out} is up to date with ${source.package} and compiles`, () => {
			const file = readFileSync(join(root, source.out), "utf8");
			expect(file).toBe(generate(source));
			const result = compile(file, { sourcePath: source.out, platform: "browser" }) as any;
			expect(result.errors ?? []).toEqual([]);
			expect(result.css.length).toBeGreaterThan(1000);
		});
	}
});

const components = [
	{
		file: "src/components/button/button.imba",
		styles: "src/components/button/button.styles.imba",
		spectrum: [".spectrum-Button--accent", ".spectrum-Button--staticWhite", ".spectrum.spectrum--express"],
		// the tag's layout and the static-color fix that must beat Spectrum's base rules
		local: ["display: inline-flex", ".spectrum-Button.spectrum-Button--staticWhite:not(#_)"],
	},
	{
		file: "src/components/icon/icon.imba",
		styles: "src/components/icon/icon.styles.imba",
		spectrum: [".spectrum-Icon--sizeL", "fill: currentColor"],
		local: ["flex-shrink: 0", '[dir="rtl"] .isn-Icon--flipRtl'],
	},
	{
		file: "src/components/progress-circle/progress-circle.imba",
		styles: "src/components/progress-circle/progress-circle.styles.imba",
		spectrum: [".spectrum-ProgressCircle--indeterminate", "@keyframes spectrum-fill-mask-1"],
		local: ["flex-shrink: 0"],
	},
];

describe("components bring their Spectrum styles and their own Imba css", () => {
	for (const component of components) {
		test(component.file, async () => {
			const outdir = mkdtempSync(join(tmpdir(), "isn-css-"));
			try {
				collectedCss.clear();
				const result = await Bun.build({
					entrypoints: [join(root, component.file)],
					outdir,
					plugins: [imbaPlugin("browser")],
				});
				expect(result.success).toBe(true);
				// nothing comes from a .css file any more
				expect(result.outputs.some((o) => o.path.endsWith(".css"))).toBe(false);
				const spectrum = collectedCss.get(join(root, component.styles)) ?? "";
				const local = collectedCss.get(join(root, component.file)) ?? "";
				for (const selector of component.spectrum) expect(spectrum).toContain(selector);
				for (const rule of component.local) expect(local).toContain(rule);
			} finally {
				rmSync(outdir, { recursive: true, force: true });
			}
		});
	}

	test("no component keeps a .css file or imports a @spectrum-css stylesheet", async () => {
		expect(await Array.fromAsync(new Bun.Glob("src/components/**/*.css").scan(root))).toEqual([]);
		for await (const file of new Bun.Glob("src/**/*.imba").scan(root)) {
			expect(readFileSync(join(root, file), "utf8")).not.toMatch(/import ['"]@spectrum-css\//);
		}
	});
});

test("the theme brings the Spectrum tokens", () => {
	const file = "src/theme/tokens.styles.imba";
	const { css } = compile(readFileSync(join(root, file), "utf8"), { sourcePath: file, platform: "browser" }) as any;
	for (const selector of [".spectrum--light", ".spectrum--dark", ".spectrum--large"]) expect(css).toContain(selector);
});
