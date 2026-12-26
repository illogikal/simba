import { describe, expect, test } from "bun:test";
import { createFlexStore, FlexStore } from "../src/components/flex/flex.store.imba";
import { createGridStore } from "../src/components/grid/grid.store.imba";
import {
	applyLayoutVars,
	gridColumns,
	isGridColumns,
	isLayoutSpacing,
	layoutLength,
	layoutSpacing,
	markListItems,
} from "../src/lib/layout";
import { connectProps, storeWarnings } from "../src/lib/store-tag";

describe("layout spacing values", () => {
	test("a Spectrum spacing number becomes its token, and CSS values stay as written", () => {
		expect(layoutSpacing("300")).toBe("var(--spectrum-spacing-300)");
		expect(layoutSpacing("0")).toBe("0");
		expect(layoutSpacing("1.5rem")).toBe("1.5rem");
		expect(layoutSpacing("clamp(8px, 2vw, 24px)")).toBe("clamp(8px, 2vw, 24px)");
		expect(layoutSpacing("var(--my-gap)")).toBe("var(--my-gap)");
		// the two mix: the token on the block sides, a length on the inline ones
		expect(layoutSpacing("300 12px")).toBe("var(--spectrum-spacing-300) 12px");
	});

	test("anything else is refused rather than passed to CSS", () => {
		for (const bad of ["red", "12", "350", "1px 2px 3px 4px 5px", "calc(1px", "300;color:red"]) {
			expect(isLayoutSpacing(bad), bad).toBe(false);
			expect(layoutSpacing(bad), bad).toBe("");
		}
		expect(isLayoutSpacing("")).toBe(true); // empty is "leave it"
	});

	test("a size is a CSS length, or a bare number of pixels", () => {
		expect(layoutLength("480")).toBe("480px");
		expect(layoutLength("30rem")).toBe("30rem");
		expect(layoutLength("wide")).toBe("");
	});
});

describe("grid columns", () => {
	test("a count, auto, or the columns themselves, each allowed to shrink", () => {
		expect(gridColumns("3")).toBe("repeat(3, minmax(0, 1fr))");
		expect(gridColumns("2fr 1fr")).toBe("minmax(0, 2fr) minmax(0, 1fr)");
		expect(gridColumns("240px 1fr")).toBe("240px minmax(0, 1fr)");
		expect(gridColumns("auto", "200")).toBe("repeat(auto-fill, minmax(min(100%, 200px), 1fr))");
		expect(gridColumns("")).toBe("minmax(0, 1fr)");
	});

	test("columns it can't use are refused", () => {
		for (const bad of ["0", "25", "2fr red", "lots"]) expect(isGridColumns(bad), bad).toBe(false);
		expect(createGridStore({ columns: "lots" }).columns).toBe("auto");
	});
});

describe("plain props (connectProps)", () => {
	// a tag stand-in: connectProps only needs a prototype to put the properties on
	class Plain {}
	connectProps(Plain, FlexStore);

	test("no store is made, and an unset prop reads as the model's default", () => {
		const tag = new Plain() as any;
		expect(tag.store).toBeNull();
		expect(tag.gap).toBe("200");
		expect(tag.direction).toBe("row");
	});

	test("a prop is checked against the model, and null puts the default back", () => {
		const was = storeWarnings.enabled;
		storeWarnings.enabled = false;
		const tag = new Plain() as any;
		tag.direction = "column";
		tag.gap = "red"; // refused: not a spacing value
		tag.align = "sideways"; // refused: not one of the options
		expect(tag.direction).toBe("column");
		expect(tag.gap).toBe("200");
		expect(tag.align).toBe("stretch");
		tag.direction = null;
		expect(tag.direction).toBe("row");
		storeWarnings.enabled = was;
		expect(tag.store).toBeNull();
	});

	test("a store handed in is read and written instead", () => {
		const tag = new Plain() as any;
		const store = createFlexStore({ gap: "400" });
		tag.store = store;
		expect(tag.gap).toBe("400");
		tag.gap = "100";
		expect(store.gap).toBe("100");
	});
});

describe("layout helpers on elements", () => {
	test("variables are set and taken away one by one, leaving the page's own style alone", () => {
		const props = new Map<string, string>([["color", "red"]]);
		const el = {
			style: {
				getPropertyValue: (n: string) => props.get(n) ?? "",
				setProperty: (n: string, v: string) => props.set(n, v),
				removeProperty: (n: string) => props.delete(n),
			},
		} as unknown as HTMLElement;
		applyLayoutVars(el, { "--spectrum-flex-gap": "var(--spectrum-spacing-300)" });
		expect(props.get("--spectrum-flex-gap")).toBe("var(--spectrum-spacing-300)");
		applyLayoutVars(el, { "--spectrum-flex-gap": "" });
		expect(props.has("--spectrum-flex-gap")).toBe(false);
		expect(props.get("color")).toBe("red");
	});

	test("a list's children become its items, and stop being, without touching their own roles", () => {
		const attrs = (seed: Record<string, string> = {}) => {
			const a = new Map(Object.entries(seed));
			return {
				hasAttribute: (n: string) => a.has(n),
				getAttribute: (n: string) => a.get(n) ?? null,
				setAttribute: (n: string, v: string) => a.set(n, v),
				removeAttribute: (n: string) => a.delete(n),
				a,
			};
		};
		const plain = attrs();
		const own = attrs({ role: "button" });
		const el = { children: [plain, own] } as unknown as Element;
		markListItems(el, true);
		expect(plain.a.get("role")).toBe("listitem");
		expect(own.a.get("role")).toBe("button");
		markListItems(el, false);
		expect(plain.a.has("role")).toBe(false);
		expect(own.a.get("role")).toBe("button");
	});
});

describe("sizes written as numbers", () => {
	test("a breakpoint can be the number of pixels itself", () => {
		const grid = createGridStore({ stackBelow: 520 } as never);
		expect(grid.stackBelow).toBe(520);
		expect(layoutLength(grid.stackBelow)).toBe("520px");
		expect(createGridStore({ stackBelow: -4 } as never).stackBelow).toBe("");
	});
});
