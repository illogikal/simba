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
	fillEmptyFallbacks,
	flattenMedia,
	generate,
	globalModBlock,
	groupHooks,
	hookBase,
	hookKind,
	LOCAL_MARKER,
	MOD_MARKER,
	modBlock,
	modHooks,
	SOURCES,
	spaceColorAlpha,
	spaceMathSlash,
	splitLocal,
	stripMods,
} from "../../../tools/spectrum-to-imba";

const root = resolve(import.meta.dir, "..");

describe("spectrum → imba conversion", () => {
	test("pseudo-classes become Imba modifiers", () => {
		expect(convertSelector(".spectrum-Button:focus-visible:after,\n.spectrum-Button.is-focused:after")).toBe(
			".spectrum-Button@focus-visible@after, .spectrum-Button.is-focused@after",
		);
		expect(convertSelector(".a:hover:not(.b) > .c::before")).toBe(".a@hover@not(.b) > .c@before");
		expect(convertSelector(".a::-moz-focus-inner")).toBe(".a::-moz-focus-inner");
		// Imba's parser gives up on :dir() and :lang(); @dir()/@lang() compile back to them
		expect(convertSelector('.a:dir(rtl), [dir="rtl"] .a')).toBe('.a@dir(rtl), [dir="rtl"] .a');
		expect(convertSelector(".a:lang(ja)")).toBe(".a@lang(ja)");
	});

	test("every pseudo-class we rewrite compiles back to that pseudo-class", () => {
		// the point of the @-form is to get Imba past its parser without changing the CSS.
		// If a future Imba writes one of these as a class instead, this fails rather than
		// silently shipping a selector that matches nothing.
		for (const pseudo of ["only-child", "first-of-type", "read-only", "nth-child(2)", "target", "empty"]) {
			const selector = convertSelector(`.a:${pseudo}`);
			expect(selector).toBe(`.a@${pseudo}`);
			const result = compile(`global css ${selector}\n\tcolor: red\n`, {
				sourcePath: "x.imba",
				platform: "browser",
			}) as { js: string; errors?: unknown[] };
			expect(result.errors ?? []).toEqual([]);
			expect(result.js).toContain(`:${pseudo.replace(/\(.*/, "")}`);
			expect(result.js).not.toContain(`.@${pseudo}`);
		}
	});

	test("an empty var() fallback becomes the property's initial value", () => {
		// Spectrum writes "this, or nothing"; Imba's parser rejects the empty form
		expect(fillEmptyFallbacks("var(--spectrum-logical-rotation,)")).toBe("var(--spectrum-logical-rotation, initial)");
		expect(fillEmptyFallbacks("var(--a, )")).toBe("var(--a, initial)");
		expect(fillEmptyFallbacks("var(--a, 2px)")).toBe("var(--a, 2px)");
		expect(fillEmptyFallbacks("translate(var(--a,)) var(--b,)")).toBe("translate(var(--a, initial)) var(--b, initial)");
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

	test("inset avoids Imba's position:absolute alias; !important becomes a property modifier", () => {
		expect(convertDecl(["inset", "0"])).toEqual([
			["inset-block", "0"],
			["inset-inline", "0"],
		]);
		// Imba writes it on the property, and puts it on every longhand the shorthand becomes
		expect(convertDecl(["color", "red !important"])).toEqual([["color@important", "red"]]);
		expect(convertDecl(["inset", "0 !important"])).toEqual([
			["inset-block@important", "0"],
			["inset-inline@important", "0"],
		]);
	});

	test("a vendor pseudo-class is dropped, a vendor pseudo-element kept", () => {
		const imba = cssToImba(".a:-moz-ui-invalid { color: red } .b::-webkit-search-cancel-button { display: none }");
		expect(imba).not.toContain("-moz-ui-invalid");
		expect(imba).toContain("global css .b::-webkit-search-cancel-button");
	});

	test(":has() becomes @has(), which compiles back to :has()", () => {
		expect(convertSelector(".a:has(:focus) .b")).toBe(".a@has(@focus) .b");
		const result = compile("global css .a@has(@focus)\n\tcolor: red\n", {
			sourcePath: "x.imba",
			platform: "browser",
		}) as { js: string; errors?: unknown[] };
		expect(result.errors ?? []).toEqual([]);
		expect(result.js).toContain(":has(");
		expect(result.js).toContain(":focus");
	});

	test(":not() is chained one argument at a time, never a comma list", () => {
		// A comma inside a modifier's brackets is read as the end of a selector in a list when
		// the rule is in a @media block, and what follows is prefixed with the media condition:
		//   .a@not(.x, .y)  ->  .a:not(.x, :media(hover: hover) .y)
		// `:media(…)` is not a pseudo-class, so the selector is invalid and the browser throws
		// the rule away. Nine rules were lost to this, every one of them a hover state, because
		// `@media (hover: hover)` is where Spectrum puts hover.
		expect(convertSelector(".a:hover:not(.x, .y)")).toBe(".a@hover@not(.x)@not(.y)");
		expect(convertSelector(".a:not(.x)")).toBe(".a@not(.x)");
		expect(convertSelector(".a:not(:disabled, .b, .c):focus")).toBe(".a@not(@disabled)@not(.b)@not(.c)@focus");

		// the behaviour itself, so this still means something if Imba ever fixes it
		const broken = compile("global css @media(hover: hover)\n\t.a@not(.x, .y)\n\t\tcolor: red\n", {
			sourcePath: "x.imba",
			platform: "browser",
		}) as { js: string };
		expect(broken.js).toContain(":media(");
		const chained = compile("global css @media(hover: hover)\n\t.a@not(.x)@not(.y)\n\t\tcolor: red\n", {
			sourcePath: "x.imba",
			platform: "browser",
		}) as { js: string };
		expect(chained.js).not.toContain(":media(");
		expect(chained.js).toContain(":not(.x):not(.y)");
	});

	test("no component ships a selector the browser would throw away", () => {
		// the end of the chain: whatever the sources say, nothing compiled may carry `:media(`
		const components = readdirSync(join(root, "src/components"));
		for (const name of components) {
			const path = join(root, `src/components/${name}/${name}.styles.imba`);
			let source: string;
			try {
				source = readFileSync(path, "utf8");
			} catch {
				continue;
			}
			const result = compile(source, { sourcePath: path, platform: "browser" }) as { js: string };
			expect(result.js, name).not.toContain(":media(");
			// and the spelling that causes it, so the cause is caught before the symptom
			expect(source, name).not.toMatch(/@not\([^)]*,/);
		}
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
		const file = `# generated\nglobal css .a\n\tcolor: red\n\n${LOCAL_MARKER} of X ====\nglobal css .spectrum-X\n\tgap: 1px\n`;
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
			// The component's own rules are written against its root class: `.spectrum-<Tag>` where
			// the host carries the Spectrum class itself, `.spectrum-<Tag>-host` where it wraps a
			// Spectrum element.
			//
			// A component that has left SOURCES owns its whole file, so there is no local section
			// to look in: the rules are the file.
			const split = splitLocal(styles);
			const local = split.local || split.generated;
			const roots = [`global css .spectrum-${tagClass}`, `global css .spectrum-${tagClass}-host`];
			expect(roots.some((root) => local.includes(root))).toBe(true);
			const tag = readFileSync(join(root, `src/components/${name}/${name}.imba`), "utf8");
			expect(tag).not.toMatch(/^\s*(global )?css\b/m);
		});
	}
});

describe("generated .styles.imba files", () => {
	for (const source of SOURCES) {
		test(`${source.out} is up to date with ${source.package} and compiles`, () => {
			const file = readFileSync(join(root, source.out), "utf8");
			// the generated Spectrum part matches the package; a local section and the mod-hook
			// list may follow
			expect(splitLocal(stripMods(file)).generated).toBe(generate(source));
			const result = compile(file, { sourcePath: source.out, platform: "browser" }) as any;
			expect(result.errors ?? []).toEqual([]);
			// something came out, and it is most of what went in. A package can be small — a tag
			// group and a swatch group are a few layout rules over the items inside them — so
			// this is measured against the file rather than against a fixed size.
			expect(result.css.length).toBeGreaterThan(file.length / 4);
		});
	}
});

describe("every .styles.imba file compiles", () => {
	// The suite above covers the files still generated from a package. A component that has left
	// SOURCES is nobody's output any more, so its file is checked here instead: it has to compile
	// and it has to produce CSS, or a component would quietly lose its looks.
	for (const name of readdirSync(join(root, "src/components"))) {
		const path = `src/components/${name}/${name}.styles.imba`;
		test(`${path} compiles to CSS`, () => {
			const file = readFileSync(join(root, path), "utf8");
			const result = compile(file, { sourcePath: path, platform: "browser" }) as any;
			expect(result.errors ?? []).toEqual([]);
			// every class the file writes a rule for comes out the other side. Size is no use as a
			// measure here: a file can be mostly prose over one rule (the Clickout is behaviour
			// and draws nothing), and a component can be a few layout rules over its items.
			const classes = [...file.matchAll(/^global css \.([A-Za-z][\w-]*)/gm)].map((m) => m[1]);
			expect(classes.length).toBeGreaterThan(0);
			for (const name of new Set(classes)) expect(result.css).toContain(name);
		});
	}
});

const styleFiles = () =>
	readdirSync(join(root, "src"), { recursive: true, encoding: "utf8" })
		.filter((name) => name.endsWith(".styles.imba"))
		.map((name) => ({
			path: join(root, "src", name),
			text: readFileSync(join(root, "src", name), "utf8"),
			component: /^components\/([^/]+)\//.exec(name)?.[1] ?? "",
		}));

const tokensFile = SOURCES.find((source) => source.tokens)?.out ?? "";

describe("the --mod-* hooks a styles file reads", () => {
	test("are listed at the end of the file, and the list is complete", () => {
		for (const file of styleFiles()) {
			if (file.path.endsWith(tokensFile) || !modHooks(file.text).length) continue;
			const listed = new Set([...file.text.matchAll(/^# {3}(--mod-[a-zA-Z0-9-]+)$/gm)].map((match) => match[1]!));
			// every hook the file reads is named, and nothing is named that it doesn't read
			expect([...listed].sort()).toEqual(modHooks(file.text));
			// and the block itself is what the generator would write now
			expect(file.text.endsWith(modBlock(file.text, file.component))).toBe(true);
		}
	});

	test("are named, never declared with a value of their own", () => {
		// a declaration would shadow an override set on an ancestor, which is where the docs Mods
		// panel and an app both set one, so the list stays a list
		for (const file of styleFiles()) {
			const block = file.text.slice(stripMods(file.text).length);
			expect(block).not.toMatch(/^#?\s*--mod-[a-zA-Z0-9-]+:/m);
		}
	});

	test("include every global hook in the tokens file's own list", () => {
		// a component reading an unlisted global hook is how --mod-avatar-animation-duration got
		// in: nothing said the library honoured it
		const files = styleFiles().filter((file) => !file.path.endsWith(tokensFile));
		const tokens = readFileSync(join(root, tokensFile), "utf8");
		expect(tokens.endsWith(globalModBlock(files))).toBe(true);
		for (const file of files) {
			for (const name of groupHooks(modHooks(file.text), file.component).global) {
				expect(tokens).toContain(`#   ${name}`);
			}
		}
	});

	test("a nested hover query is hoisted, and any other nesting is refused", () => {
		// Imba cannot write `@media A and B` in any spelling, so the one nesting Spectrum uses —
		// hover inside forced-colors — is inlined; its rules already carry :hover themselves
		const nested = (inner: string) => [
			{
				kind: "at" as const,
				name: "media",
				params: "(forced-colors: active)",
				children: [
					{ kind: "rule" as const, selector: ".a", decls: [["color", "red"]] as [string, string][] },
					{
						kind: "at" as const,
						name: "media",
						params: inner,
						children: [
							{ kind: "rule" as const, selector: ".a:hover", decls: [["color", "blue"]] as [string, string][] },
						],
					},
				],
			},
		];
		const flat = flattenMedia(nested("(hover: hover)"));
		expect(flat.length).toBe(1);
		const children = (flat[0] as { children: unknown[] }).children;
		expect(children.length).toBe(2);
		expect(children.every((child) => (child as { kind: string }).kind === "rule")).toBe(true);
		expect(() => flattenMedia(nested("(min-width: 600px)"))).toThrow(/cannot be written in Imba/);
	});

	test("a color's alpha survives the slash", () => {
		// Imba reads the slash as division when nothing separates it and drops the alpha, so a
		// 10% wash came out as solid blue over an asset card's picture
		expect(spaceColorAlpha("rgb(27 127 245/10%)")).toBe("rgb(27 127 245 / 10%)");
		expect(spaceColorAlpha("rgba(27 127 245/0.1)")).toBe("rgba(27 127 245 / 0.1)");
		// already spaced, or no alpha at all: left alone
		expect(spaceColorAlpha("rgb(27 127 245 / 10%)")).toBe("rgb(27 127 245 / 10%)");
		expect(spaceColorAlpha("rgb(27 127 245)")).toBe("rgb(27 127 245)");
		// and it is not a general slash rewrite: a font shorthand or a grid area keeps its own
		expect(spaceColorAlpha("font: 12px/1.5 sans-serif")).toBe("font: 12px/1.5 sans-serif");
	});

	test("division inside a math function keeps its spaces", () => {
		// Imba's css parser gives up on a slash against a bracket, and reports nothing but an
		// internal error: the whole menu stylesheet failed to compile over this one value
		expect(spaceMathSlash("max(0px, (var(--a) - var(--b))/2)")).toBe("max(0px, (var(--a) - var(--b)) / 2)");
		expect(spaceMathSlash("calc(100%/3)")).toBe("calc(100% / 3)");
		// already spaced: left as it is
		expect(spaceMathSlash("calc(100% / 3)")).toBe("calc(100% / 3)");
		// outside a math function a slash is a separator, not division, and stays put
		expect(spaceMathSlash("12px/1.5 sans-serif")).toBe("12px/1.5 sans-serif");
		expect(spaceMathSlash("url(a/b.png)")).toBe("url(a/b.png)");
	});

	test("stripping the block leaves whatever follows it alone", () => {
		// a freshly scaffolded component has its local section written after the block, and a
		// strip that cut to the end of the file deleted that section on the next `bun run styles`
		const file = [
			"global css .spectrum-Thing",
			"\tcolor: var(--mod-thing-color, var(--spectrum-thing-color))",
			"",
			`${MOD_MARKER} read by this file (generated by \`bun run styles\`) ====`,
			"#",
			"# Its own:",
			"#   --mod-thing-color",
			"",
			`${LOCAL_MARKER} of the Thing tag (kept by \`bun run styles\`) ====`,
			"",
			"global css .spectrum-Thing",
			"\tdisplay: inline-flex",
			"",
		].join("\n");
		const stripped = stripMods(file);
		expect(stripped).not.toContain(MOD_MARKER);
		expect(splitLocal(stripped).local).toContain("global css .spectrum-Thing");
		// and the hooks are still found, block or no block
		expect(modHooks(stripped)).toEqual(["--mod-thing-color"]);
	});

	test("a component's own hooks are told apart from another component's, hyphens aside", () => {
		const groups = groupHooks(
			[
				"--mod-actionbutton-content-color-default",
				"--mod-progress-circle-size",
				"--mod-button-animation-duration",
				"--mod-animation-duration-100",
			],
			"action-button",
		);
		expect(groups.own).toEqual(["--mod-actionbutton-content-color-default"]);
		expect(groups.other).toEqual(["--mod-progress-circle-size", "--mod-button-animation-duration"]);
		expect(groups.global).toEqual(["--mod-animation-duration-100"]);
	});
});

const components = [
	{
		file: "src/components/button/button.imba",
		styles: "src/components/button/button.styles.imba",
		spectrum: [".spectrum-Button--accent", ".spectrum-Button--staticWhite", ".spectrum.spectrum--express"],
		local: [],
		// the Button keeps all its styles in button.styles.imba: its layout, the extra variants and
		// the pending look (under .spectrum-Button-host, so they outrank Spectrum's base rules) are in the local section
		stylesLocal: [
			"display: inline-flex",
			".spectrum-Button-host .spectrum-Button.spectrum-Button--success:not(._0)",
			".spectrum-Button-host .spectrum-Button.spectrum-Button--dark.spectrum-Button--outline:not(._0)",
			"opacity: 0.7",
		],
	},
	{
		file: "src/components/icon/icon.imba",
		styles: "src/components/icon/icon.styles.imba",
		spectrum: [".spectrum-Icon--sizeL", "fill: currentColor"],
		local: [],
		stylesLocal: [".spectrum-Icon:not(._0)", '[dir="rtl"] .spectrum-Icon--flipRtl'],
	},
	{
		file: "src/components/progress-circle/progress-circle.imba",
		styles: "src/components/progress-circle/progress-circle.styles.imba",
		spectrum: [".spectrum-ProgressCircle--indeterminate", "@keyframes spectrum-fill-mask-1"],
		local: [],
		stylesLocal: [".spectrum-ProgressCircle:not(._0)"],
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

	test("every component with a real button or link presses when it is held", () => {
		// the animation lives in one file (lib/press.styles.imba) and is switched on by the
		// spectrum-Pressable class. A new button-ish component that renders <button> or <a> and
		// forgets either of them would look dead under the finger, which is hard to notice
		// in review and impossible to notice in a screenshot.
		// A control that is a bar rather than a button is left out: scaling a full-width heading
		// or row by 4% shifts its text under the finger, which reads as a fault rather than as
		// a press. Keep this list short, and say why for each one.
		const bars: Record<string, string> = {
			accordion: "a section heading is a full-width bar, not a button-shaped control",
		};
		const dirs = readdirSync(join(root, "src/components"));
		const missing: string[] = [];
		for (const name of dirs) {
			if (bars[name]) continue;
			const file = join(root, `src/components/${name}/${name}.imba`);
			const source = readFileSync(file, "utf8");
			// a real <button>, or a link that is dressed as one (Button renders <a.spectrum-Button>
			// for an href). An ordinary link inside a component — an avatar's — is not a button
			// and is left alone.
			const isButton = /<button[.\s$]/.test(source) || /<a\.spectrum-\w*Button/.test(source);
			if (!isButton) continue;
			const presses = source.includes("spectrum-Pressable") && source.includes("lib/press.styles");
			if (!presses) missing.push(name);
			// every element that can be pressed, not just the first
			const elements = (source.match(/<button[.$][\w$-]*|<a\.spectrum-\w*Button/g) ?? []).length;
			const marked = (source.match(/spectrum-Pressable/g) ?? []).length;
			if (presses && marked < elements) missing.push(`${name} (${marked} of ${elements} marked)`);
		}
		expect(missing).toEqual([]);
	});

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
		// the four shared files: press.styles.imba holds the press animation the buttons share,
		// validation.styles.imba the valid and invalid look the fields share, popover.styles.imba
		// where every overlay sits, and chevron.styles.imba the turn a chevron makes when the thing
		// it belongs to opens (the chips a Search collects are Tags, so their CSS comes from the Tag
		// component itself)
		expect(styles).toEqual(
			[
				...components,
				"src/lib/chevron.styles.imba",
				"src/lib/popover.styles.imba",
				"src/lib/press.styles.imba",
				"src/lib/validation.styles.imba",
				"src/theme/tokens.styles.imba",
			].sort(),
		);
	});

	test("one component: its CSS and its dependencies' (a Button shows an Icon and a ProgressCircle)", async () => {
		expect(await stylesFor("import { Icon } from '../components/icon/icon'\nconsole.log Icon\n")).toEqual([
			"src/components/icon/icon.styles.imba",
		]);
		expect(await stylesFor("import { Button } from '../components/button/button'\nconsole.log Button\n")).toEqual([
			"src/components/button/button.styles.imba",
			"src/components/icon/icon.styles.imba",
			"src/components/progress-circle/progress-circle.styles.imba",
			"src/lib/press.styles.imba",
		]);
	});
});

/**
 * The Mods panel groups hooks by what kind of value they take and gathers each property's states
 * under it, both read off the name — the lists themselves are generated for the same reason, and
 * a category someone maintains by hand drifts from the CSS exactly as the old lists did.
 */
describe("a hook's group is read off its name", () => {
	test("the kind of value", () => {
		expect(hookKind("--mod-badge-background-color-accent")).toBe("color");
		expect(hookKind("--mod-statuslight-dot-size")).toBe("size");
		expect(hookKind("--mod-accordion-item-edge-to-text")).toBe("spacing");
		expect(hookKind("--mod-badge-corner-radius")).toBe("corner");
		expect(hookKind("--mod-card-title-font-weight")).toBe("type");
		expect(hookKind("--mod-actionbutton-animation-duration")).toBe("motion");
		expect(hookKind("--mod-buttongroup-justify-content")).toBe("layout");
	});

	test("a border is not a kind of its own", () => {
		// anatomy and kind of value are different questions: a border color is a color and a
		// border width is a size, so a "border" group would hold the same hook twice.
		expect(hookKind("--mod-button-border-color-default")).toBe("color");
		expect(hookKind("--mod-button-border-width")).toBe("size");
	});

	test("motion wins over the words inside it", () => {
		// `animation-duration` carries no color or size word, but `transition-ease-in-out` does
		// not either and `slide-distance` reads as a size unless motion is tested first.
		expect(hookKind("--mod-popover-animation-distance")).toBe("motion");
	});

	test("a name that says nothing gets no group", () => {
		expect(hookKind("--mod-colorwheel-path")).toBe("");
		expect(hookKind("--mod-avatar-initials-dark")).toBe("");
	});

	test("states are gathered under the property they belong to", () => {
		expect(hookBase("--mod-button-background-color-hover")).toEqual({
			base: "--mod-button-background-color",
			state: "hover",
		});
		expect(hookBase("--mod-button-background-color-key-focus")).toEqual({
			base: "--mod-button-background-color",
			state: "key-focus",
		});
		// longest first, or `key-focus` would be filed as `focus` under a base ending in `-key`
		expect(hookBase("--mod-button-background-color-key-focus").base).not.toContain("key");
		expect(hookBase("--mod-badge-corner-radius")).toEqual({
			base: "--mod-badge-corner-radius",
			state: "",
		});
	});
});
