import { describe, expect, test } from "bun:test";
import { readdirSync } from "node:fs";
import { join } from "node:path";
// @ts-expect-error Imba module
import { ColorsModel } from "../src/app.store.imba";
import { colorDistance, formatColor, harmonies, nearestColors, toHex8 } from "../src/docs/color-tools";
import {
	collectVariables,
	filterVariables,
	groupOf,
	isScaleColorToken,
	kindOf,
	type ResolvedVar,
	referenceChain,
} from "../src/docs/css-vars";
// @ts-expect-error Imba module
import { createColorStudio, PALETTE_STORAGE_KEY } from "../src/docs/pages/color-studio.store.imba";
// @ts-expect-error Imba module
import { PAGE_SIZE, VariablesStore } from "../src/docs/pages/variables.store.imba";
import { createPlayground } from "../src/docs/playground";
import { loadAllDocs } from "../src/docs/registry";

const docs = await loadAllDocs();

describe("css variables", () => {
	const style = (decls: Record<string, string>) => {
		const names = Object.keys(decls);
		return Object.assign([...names], { getPropertyValue: (n: string) => ` ${decls[n]} ` });
	};
	const sheets = [
		{
			cssRules: [
				{ selectorText: ".spectrum--dark:not(._0)", style: style({ "--spectrum-gray-800": "rgb(1, 1, 1)" }) },
				{
					selectorText: ".spectrum:not(._0)",
					style: style({ "--spectrum-a": "var(--spectrum-b)", "--spectrum-b": "4px", "--other": "x" }),
				},
				{ selectorText: ".spectrum-Button", style: style({ "--spectrum-button-x": "1px" }) },
				{ selectorText: ".spectrum--light", style: style({ "--spectrum-gray-800": "rgb(9, 9, 9)" }) },
			],
		},
	];

	test("collects --spectrum-* from theme selectors only, global → light → dark", () => {
		const vars = collectVariables(sheets as any);
		expect(vars.map((v) => `${v.group}:${v.name}=${v.raw}`)).toEqual([
			"global:--spectrum-a=var(--spectrum-b)",
			"global:--spectrum-b=4px",
			"light:--spectrum-gray-800=rgb(9, 9, 9)",
			"dark:--spectrum-gray-800=rgb(1, 1, 1)",
		]);
		expect(groupOf(".spectrum--large:not(._0)")).toBe("large");
		expect(groupOf(".spectrum-Button")).toBeNull();
	});

	test("kinds and reference chains", () => {
		expect(kindOf("--spectrum-gray-800", "rgb(1, 2, 3)")).toBe("color");
		expect(kindOf("--spectrum-corner-radius-100", "4px")).toBe("size");
		expect(kindOf("--spectrum-animation-duration-100", "130ms")).toBe("duration");
		expect(kindOf("--spectrum-overlay-opacity", "0.6")).toBe("opacity");
		expect(kindOf("--spectrum-sans-font-family-stack", "adobe-clean, sans-serif")).toBe("font");
		const raw = new Map([
			["--a", "var(--b)"],
			["--b", "var(--c, 2px)"],
			["--c", "4px"],
		]);
		expect(referenceChain("--a", raw)).toEqual(["--a", "--b", "--c"]);
		expect(isScaleColorToken("--spectrum-blue-900")).toBe(true);
		expect(isScaleColorToken("--spectrum-accent-color-900")).toBe(true);
		expect(isScaleColorToken("--spectrum-logic-button-and-border-color")).toBe(false);
	});

	test("filter by words, kind, group and references", () => {
		const vars: ResolvedVar[] = [
			{ name: "--spectrum-gray-800", group: "light", raw: "rgb(1,1,1)", resolved: "rgb(1, 1, 1)", kind: "color" },
			{
				name: "--spectrum-x",
				group: "global",
				raw: "var(--spectrum-gray-800)",
				resolved: "rgb(1, 1, 1)",
				kind: "color",
			},
			{ name: "--spectrum-gap", group: "medium", raw: "8px", resolved: "8px", kind: "size" },
		];
		const base = { search: "", kinds: [], group: "all", onlyReferences: false };
		expect(filterVariables(vars, { ...base, search: "gray 800" }).map((v) => v.name)).toEqual([
			"--spectrum-gray-800",
			"--spectrum-x",
		]);
		expect(filterVariables(vars, { ...base, kinds: ["size"] })).toHaveLength(1);
		expect(filterVariables(vars, { ...base, group: "light" })).toHaveLength(1);
		expect(filterVariables(vars, { ...base, onlyReferences: true }).map((v) => v.name)).toEqual(["--spectrum-x"]);

		// onlyRoots is the exact inverse: the base of a chain, not the alias pointing at it
		expect(filterVariables(vars, { ...base, onlyRoots: true }).map((v) => v.name)).toEqual([
			"--spectrum-gray-800",
			"--spectrum-gap",
		]);
		// and asking for both leaves nothing, because nothing is both an alias and the thing aliased
		expect(filterVariables(vars, { ...base, onlyRoots: true, onlyReferences: true })).toHaveLength(0);
		// an empty usedBy means every variable, rather than none
		expect(filterVariables(vars, { ...base, usedBy: "" })).toHaveLength(3);
	});

	test("VariablesStore: filters, paging and the URL", () => {
		const store = VariablesStore.create();
		const vars = Array.from({ length: PAGE_SIZE + 10 }, (_, i) => ({
			name: `--spectrum-v-${i}`,
			group: i % 2 ? "light" : "global",
			raw: "1px",
			resolved: "1px",
			kind: "size",
		}));
		store.load(vars);
		expect(store.visible).toHaveLength(PAGE_SIZE);
		expect(store.hasMore).toBe(true);
		store.showMore();
		expect(store.hasMore).toBe(false);
		expect(store.sections.map(([g]: [string]) => g)).toEqual(["global", "light"]);

		store.toggleKind("color");
		store.setSearch("v-1");
		expect(store.query).toBe("search=v-1&kinds=color");
		store.toggleKind("bogus");
		expect(store.kinds.slice()).toEqual(["color"]);

		const copy = VariablesStore.create();
		copy.loadQuery(`?${store.query}&group=nope`);
		expect(copy.search).toBe("v-1");
		expect(copy.group).toBe("all");
		copy.clearFilters();
		expect(copy.query).toBe("");
	});
});

describe("color studio", () => {
	test("color tools", () => {
		expect(toHex8("rebeccapurple")).toBe("#663399ff");
		expect(toHex8("nope")).toBeNull();
		expect(formatColor("#ff000080", "RGBA")).toBe("rgba(255, 0, 0, 0.5)");
		expect(formatColor("#ff0000ff", "HEX")).toBe("#ff0000");
		const h = harmonies("#ff0000", { analogous: 4, slices: 30, monochrome: 3 });
		expect(h.analogous).toHaveLength(4);
		expect(h.monochrome).toHaveLength(3);
		expect(h.complement).toEqual(["#00ffff"]);
		expect(colorDistance("#ff0000", "#ff0000")).toBe(0);
		const near = nearestColors("#fe0101", [
			{ name: "--blue", color: "rgb(0, 0, 255)" },
			{ name: "--red", color: "rgb(255, 0, 0)" },
			{ name: "--see-through", color: "rgba(255, 0, 0, 0.5)" },
		]);
		expect(near.map((n) => n.name)).toEqual(["--red", "--blue"]);
	});

	test("store: picking, typing, formats and the palette", () => {
		// The palette is a slice of the app store now, passed in rather than loaded here: the
		// studio reads and writes it and no longer knows about localStorage at all.
		const studio = createColorStudio(ColorsModel.create({ palette: ["#ff0000ff"] }));
		expect(studio.palette.slice()).toEqual(["#ff0000ff"]);

		studio.setHsv(120, 1, 1);
		expect(studio.color).toBe("#00ff00ff");
		studio.setAlpha(0.5);
		expect(studio.color).toBe("#00ff0080");
		studio.setFormat("RGBA");
		expect(studio.text).toBe("rgba(0, 255, 0, 0.5)");

		studio.type("not a col");
		expect(studio.draftInvalid).toBe(true);
		expect(studio.color).toBe("#00ff0080");
		studio.type("blue");
		expect(studio.color).toBe("#0000ffff");
		studio.finishTyping();
		expect(studio.text).toBe("rgb(0, 0, 255)");

		studio.add("blue");
		studio.add("#0000ff");
		expect(studio.palette.length).toBe(2);
		expect(studio.paletteCss).toBe("--palette-1: rgb(255, 0, 0);\n--palette-2: rgb(0, 0, 255);");
		studio.setCount("analogousResults", 500);
		expect(studio.analogousResults).toBe(60);
		expect(PALETTE_STORAGE_KEY).toContain("palette");
	});

	test("store: adding every color from an image, skipping those already in the palette", () => {
		const studio = createColorStudio(ColorsModel.create({ palette: ["#ff0000ff"] }));
		const fromImage = ["#ff0000", "#00ff00", "#0000ff", "#00ff00"];
		// green is listed twice but added once, so the count is two, not three
		expect(studio.missingFrom(fromImage)).toBe(2);
		studio.addAll(fromImage);
		expect(studio.palette.slice()).toEqual(["#ff0000ff", "#00ff00ff", "#0000ffff"]);
		expect(studio.missingFrom(fromImage)).toBe(0);
		studio.addAll([]);
		expect(studio.palette.length).toBe(3);
	});
});

describe("preview page", () => {
	test("every documented component has presets that apply cleanly", () => {
		// one page per component folder, in folder order
		const folders = readdirSync(join(import.meta.dir, "../src/components"), { withFileTypes: true })
			.filter((d) => d.isDirectory())
			.map((d) => d.name)
			.sort();
		expect(docs.map((d) => d.id)).toEqual(folders);
		for (const spec of docs) {
			const playground = createPlayground(spec);
			for (const preset of spec.presets ?? []) {
				expect(playground.applyPreset(preset.id)).toBe(true);
				// every preset value is valid for its prop
				for (const [key, value] of Object.entries(preset.values)) expect(playground.value(key)).toBe(value);
				expect(playground.code).toContain(`<${spec.tag}`);
			}
		}
	});
});

describe("color studio with no palette attached", () => {
	// Loading a saved palette is the app store's job now, and `app.store.test.ts` covers reading
	// it — including from storage that throws. What is left here is the studio's own behaviour
	// when it has no slice at all: a page that renders before one is attached should draw an
	// empty palette rather than throw.
	test("an empty palette, and nothing thrown", () => {
		const studio = createColorStudio(null);
		expect(studio.palette.length).toBe(0);
		expect(studio.inPalette("#ff0000")).toBe(false);
		expect(studio.paletteText).toBe("");
		// and the actions are no-ops rather than crashes
		expect(() => studio.add("#ff0000")).not.toThrow();
		expect(() => studio.remove("#ff0000")).not.toThrow();
		expect(() => studio.clearPalette()).not.toThrow();
		expect(studio.palette.length).toBe(0);
	});
});
