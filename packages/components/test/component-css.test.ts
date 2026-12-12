/**
 * Spectrum's CSS lives in Imba: each component has a `<name>.styles.imba` file generated
 * from its @spectrum-css package (tools/spectrum-to-imba.ts), and the tag's own rules are
 * `css` blocks in `<name>.imba`.
 */
import { describe, expect, test } from "bun:test";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { compile } from "imba/compiler";
import { collectedCss, imbaPlugin } from "../../../tools/imba-plugin";
import {
	COMPONENT_TOKEN_PREFIXES,
	convertDecl,
	convertSelector,
	cssToImba,
	expandTransition,
	generate,
	LOCAL_MARKER,
	SOURCES,
	splitLocal,
} from "../../../tools/spectrum-to-imba";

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

describe("local section of a .styles.imba file", () => {
	test("is split off the generated part and kept on regeneration", () => {
		const file = `# generated\nglobal css .a\n\tcolor: red\n\n${LOCAL_MARKER} of X ====\nglobal css .isn-X\n\tgap: 1px\n`;
		const { generated, local } = splitLocal(file);
		expect(generated).toBe("# generated\nglobal css .a\n\tcolor: red\n");
		expect(local).toStartWith(LOCAL_MARKER);
		expect(`${generated}\n${local}`).toBe(file);
		expect(splitLocal("# only generated\n")).toEqual({ generated: "# only generated\n", local: "" });
	});

	// every component folder (`bun run new` adds one), with its tag class: progress-circle → ProgressCircle
	const tags = readdirSync(join(root, "src/components")).map((name) => [
		name,
		name.replace(/(^|-)([a-z0-9])/g, (_m, _d, c: string) => c.toUpperCase()),
	]);
	for (const [name, tagClass] of tags) {
		test(`${name}: every style is in ${name}.styles.imba, none in ${name}.imba`, () => {
			const styles = readFileSync(join(root, `src/components/${name}/${name}.styles.imba`), "utf8");
			expect(splitLocal(styles).local).toContain(`global css .isn-${tagClass}`);
			const tag = readFileSync(join(root, `src/components/${name}/${name}.imba`), "utf8");
			expect(tag).not.toMatch(/^\s*(global )?css\b/m);
		});
	}
});

describe("generated .styles.imba files", () => {
	for (const source of SOURCES) {
		test(`${source.out} is up to date with ${source.package} and compiles`, () => {
			const file = readFileSync(join(root, source.out), "utf8");
			// the generated Spectrum part matches the package; a local section may follow
			expect(splitLocal(file).generated).toBe(generate(source));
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
		local: [],
		// the Button keeps all its styles in button.styles.imba: its layout, the extra variants and
		// the pending look (under .isn-Button, so they outrank Spectrum's base rules) are in the local section
		stylesLocal: [
			"display: inline-flex",
			".isn-Button .spectrum-Button.spectrum-Button--success:not(._0)",
			".isn-Button .spectrum-Button.spectrum-Button--dark.spectrum-Button--outline:not(._0)",
			"opacity: 0.7",
		],
	},
	{
		file: "src/components/icon/icon.imba",
		styles: "src/components/icon/icon.styles.imba",
		spectrum: [".spectrum-Icon--sizeL", "fill: currentColor"],
		local: [],
		stylesLocal: [".isn-Icon:not(._0)", '[dir="rtl"] .isn-Icon--flipRtl'],
	},
	{
		file: "src/components/progress-circle/progress-circle.imba",
		styles: "src/components/progress-circle/progress-circle.styles.imba",
		spectrum: [".spectrum-ProgressCircle--indeterminate", "@keyframes spectrum-fill-mask-1"],
		local: [],
		stylesLocal: [".isn-ProgressCircle:not(._0)"],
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
				for (const rule of (component as { stylesLocal?: string[] }).stylesLocal ?? []) {
					expect(spectrum).toContain(rule);
				}
				// Imba always emits `<tag-name> { display:block; }` per tag; nothing else may be there
				if (!component.local.length) expect(local.replace(/^[\w-]+ \{ display:block; \}\s*$/gm, "").trim()).toBe("");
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

// Each component's own .styles.imba defines the component tokens it uses, which is why
// tokens.styles.imba can leave out the ones for components simba doesn't have. This guards
// the rest: a reference with no fallback of its own, in the library or in the docs app, whose
// token nothing defines.
test("nothing refers to a Spectrum token that no file defines", () => {
	const tokens = readFileSync(join(root, "src/theme/tokens.styles.imba"), "utf8");
	const defined = new Set<string>();
	const used = new Set<string>();
	// the library, and the docs app: it is the biggest consumer of the tokens the library ships
	for (const dir of [join(root, "src"), join(root, "../../apps/docs/src")]) {
		for (const file of readdirSync(dir, { recursive: true, encoding: "utf8" })) {
			if (!/\.(imba|ts|css)$/.test(file)) continue;
			const text = readFileSync(join(dir, file), "utf8");
			for (const [, name] of text.matchAll(/^\s*--spectrum-([a-z0-9-]+):/gm)) defined.add(name!);
			if (file.endsWith("tokens.styles.imba")) continue;
			// a second argument is a fallback the file provides itself, so the token may be absent
			for (const [, name] of text.matchAll(/var\(--spectrum-([a-z0-9-]+)\s*\)/g)) used.add(name!);
		}
	}
	// tokens.styles.imba's own references too: a kept token may point to another one
	for (const [, name] of tokens.matchAll(/var\(--spectrum-([a-z0-9-]+)/g)) used.add(name!);
	const missing = [...used].filter(
		(name) => !defined.has(name) && COMPONENT_TOKEN_PREFIXES.some((p) => name.startsWith(p)),
	);
	expect(missing).toEqual([]);
});

test("the theme brings the Spectrum tokens", () => {
	const file = "src/theme/tokens.styles.imba";
	const { css } = compile(readFileSync(join(root, file), "utf8"), { sourcePath: file, platform: "browser" }) as any;
	for (const selector of [".spectrum--light", ".spectrum--dark", ".spectrum--large"]) expect(css).toContain(selector);
});

describe("an app gets the CSS of the components it imports, and no other", () => {
	/** The style files whose CSS lands in the stylesheet of an app with this entry code. */
	async function stylesFor(code: string): Promise<string[]> {
		const dir = mkdtempSync(join(root, "src/.css-entry-")); // inside src, so relative imports resolve
		try {
			writeFileSync(join(dir, "entry.imba"), code);
			collectedCss.clear();
			const result = await Bun.build({ entrypoints: [join(dir, "entry.imba")], plugins: [imbaPlugin("browser")] });
			expect(result.success).toBe(true);
			return [...collectedCss.keys()]
				.filter((file) => file.endsWith(".styles.imba"))
				.map((file) => file.slice(root.length + 1))
				.sort();
		} finally {
			rmSync(dir, { recursive: true, force: true });
		}
	}

	test("the main entry: tokens only, no component CSS", async () => {
		const styles = await stylesFor(
			"import { theme, ButtonStore, createIconStore } from '../index'\nconsole.log theme, ButtonStore, createIconStore\n",
		);
		expect(styles).toEqual(["src/theme/tokens.styles.imba"]);
	});

	test("'simba/all': every tag, so every component's CSS", async () => {
		const styles = await stylesFor(
			"import { Button, Icon, ProgressCircle, theme, createButtonStore } from '../all'\nconsole.log Button, Icon, ProgressCircle, theme, createButtonStore\n",
		);
		const components = readdirSync(join(root, "src/components")).map(
			(name) => `src/components/${name}/${name}.styles.imba`,
		);
		expect(styles).toEqual([...components, "src/theme/tokens.styles.imba"].sort());
	});

	test("one component: its CSS and its dependencies' (a Button shows an Icon and a ProgressCircle)", async () => {
		expect(await stylesFor("import { Icon } from '../components/icon/icon'\nconsole.log Icon\n")).toEqual([
			"src/components/icon/icon.styles.imba",
		]);
		expect(await stylesFor("import { Button } from '../components/button/button'\nconsole.log Button\n")).toEqual([
			"src/components/button/button.styles.imba",
			"src/components/icon/icon.styles.imba",
			"src/components/progress-circle/progress-circle.styles.imba",
		]);
	});
});
