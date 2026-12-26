import { describe, expect, test } from "bun:test";
import {
	applyOverrides,
	exportCss,
	exportImba,
	isValidOverride,
	type Override,
	parseTheme,
	parseThemeMeta,
	STYLE_ELEMENT_ID,
	toCss,
} from "../src/docs/theme-overrides";

type Compile = (code: string, options: object) => { js: string; errors?: unknown[] };

/** bun's test runner has no DOM, so applyOverrides gets the little of one it uses. */
function fakeDocument(): Document {
	const head: { children: FakeNode[] } = { children: [] };
	interface FakeNode {
		id: string;
		textContent: string;
		remove(): void;
	}
	const doc = {
		head: {
			append: (node: FakeNode) => head.children.push(node),
			get lastElementChild() {
				return head.children.at(-1) ?? null;
			},
		},
		createElement: () => {
			const node: FakeNode = {
				id: "",
				textContent: "",
				remove: () => {
					head.children = head.children.filter((c) => c !== node);
				},
			};
			return node;
		},
		getElementById: (id: string) => head.children.find((c) => c.id === id) ?? null,
		querySelectorAll: (selector: string) => head.children.filter((c) => `#${c.id}` === selector),
	};
	return doc as unknown as Document;
}

const theme: Override[] = [
	{ name: "--spectrum-accent-color-900", value: "#3b63fb", scope: "all" },
	{ name: "--spectrum-gray-50", value: "#ffffff", scope: "light" },
	{ name: "--spectrum-gray-50", value: "#1d1d1d", scope: "dark" },
	{ name: "--spectrum-corner-radius-100", value: "10px", scope: "all" },
];

describe("theme overrides", () => {
	test("a value that could escape its declaration is refused", () => {
		expect(isValidOverride("--x", "red")).toBe(true);
		expect(isValidOverride("--x", "red; } body { display: none")).toBe(false);
		expect(isValidOverride("--x", " ")).toBe(false);
		expect(isValidOverride("spectrum-gray-50", "red")).toBe(false);
		expect(isValidOverride("--x", "var(--spectrum-gray-800)")).toBe(true);
	});

	test("CSS groups by scheme and sorts, so the same theme always writes the same file", () => {
		expect(toCss(theme)).toBe(
			[
				".spectrum.spectrum {",
				"\t--spectrum-accent-color-900: #3b63fb;",
				"\t--spectrum-corner-radius-100: 10px;",
				"}",
				"",
				".spectrum--light.spectrum--light {",
				"\t--spectrum-gray-50: #ffffff;",
				"}",
				"",
				".spectrum--dark.spectrum--dark {",
				"\t--spectrum-gray-50: #1d1d1d;",
				"}",
			].join("\n"),
		);
		expect(toCss([])).toBe("");
	});

	test("a theme written by hand with plain selectors loads too", () => {
		expect(parseTheme(".spectrum--dark {\n  --spectrum-gray-50: #111;\n}")).toEqual([
			{ name: "--spectrum-gray-50", value: "#111", scope: "dark" },
		]);
	});

	test("both exports can be read back as the same theme", () => {
		const date = new Date("2026-12-13T10:00:00Z");
		for (const text of [exportCss(theme, date), exportImba(theme, date)]) {
			expect(text).toContain("2026-12-13");
			expect(parseTheme(text)).toEqual(theme.sort((a, b) => a.name.localeCompare(b.name)));
		}
	});

	test("the Imba export is a styles file Imba can compile", async () => {
		const imba = exportImba(theme, new Date(), "ocean");
		expect(imba).toContain("import './ocean.styles'");
		expect(imba).toContain("global css .spectrum--dark.spectrum--dark\n\t--spectrum-gray-50: #1d1d1d");
		const { compile } = (await import("imba/compiler")) as { compile: Compile };
		const result = compile(imba, { platform: "browser", sourcePath: "simba-theme.styles.imba" });
		expect(result.errors ?? []).toEqual([]);
		// the declarations survive the compiler, in a stylesheet it would inject
		expect(result.js).toContain("--spectrum-gray-50: #1d1d1d");
	});

	test("applying puts one style element last in head, and removes it again", () => {
		const doc = fakeDocument();
		applyOverrides(theme, doc);
		const style = doc.getElementById(STYLE_ELEMENT_ID);
		expect(style?.textContent).toContain("--spectrum-accent-color-900: #3b63fb");
		expect(doc.head.lastElementChild).toBe(style);

		applyOverrides([{ name: "--spectrum-gray-50", value: "red", scope: "light" }], doc);
		expect(doc.getElementById(STYLE_ELEMENT_ID)?.textContent).toBe(
			".spectrum--light.spectrum--light {\n\t--spectrum-gray-50: red;\n}",
		);
		expect(doc.querySelectorAll(`#${STYLE_ELEMENT_ID}`).length).toBe(1);

		applyOverrides([], doc);
		expect(doc.getElementById(STYLE_ELEMENT_ID)).toBeNull();
	});
});

describe("what a theme file says about itself", () => {
	const items = [{ name: "--spectrum-accent-color-900", value: "#111111", scope: "all" as const }];
	const meta = {
		name: "Midnight",
		createdAt: Date.parse("2026-01-02T03:04:05.000Z"),
		updatedAt: Date.parse("2026-12-25T18:00:00.000Z"),
		count: 1,
	};

	test("both exporters write the note, and it reads back", () => {
		for (const text of [exportImba(items, new Date(), "midnight", meta), exportCss(items, new Date(), meta)]) {
			const back = parseThemeMeta(text);
			expect(back.name).toBe("Midnight");
			// the day it was made survives the round trip, which is the whole reason it travels
			expect(back.createdAt).toBe(meta.createdAt);
			expect(back.updatedAt).toBe(meta.updatedAt);
			expect(back.count).toBe(1);
			// and the note does not disturb the variables underneath it
			expect(parseTheme(text)).toHaveLength(1);
		}
	});

	test("a file with no note gives nothing rather than invented times", () => {
		expect(parseThemeMeta(exportImba(items))).toEqual({});
		expect(parseThemeMeta("global css .spectrum\n\t--spectrum-gray-50: red")).toEqual({});
	});

	test("a time that was never recorded is written blank, not as 1970", () => {
		const text = exportImba(items, new Date(), "x", { name: "N", createdAt: 0, updatedAt: 0, count: 1 });
		expect(text).toContain("# created: \n");
		expect(parseThemeMeta(text).createdAt).toBeUndefined();
	});
});
