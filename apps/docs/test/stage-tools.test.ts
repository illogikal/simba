import { describe, expect, test } from "bun:test";
import {
	anyEdge,
	clearComponentMarks,
	elementAt,
	inProbe,
	markComponents,
	measure,
	nameOf,
	stepUp,
} from "../src/docs/stage-tools";

const IDS = ["button", "action-bar", "combo-box"];

/**
 * An element without a DOM: the parts these functions read, and a working `classList` so the
 * marks can be asserted. `within` is what `closest` should answer for, so the hidden probe copy
 * can be modelled without building a tree.
 */
function el(tagName: string, { imba = false, parent = null as any, within = [] as string[] } = {}): any {
	const classes = new Set<string>();
	const made: any = {
		tagName: tagName.toUpperCase(),
		parentElement: parent,
		classList: {
			toggle: (name: string, on: boolean) => (on ? classes.add(name) : classes.delete(name)),
			remove: (name: string) => classes.delete(name),
			contains: (name: string) => classes.has(name),
		},
		closest: (selector: string) => (within.includes(selector) ? el("div") : null),
		classes,
	};
	if (imba) made.__F = 555;
	return made;
}

/** A canvas whose `querySelectorAll` answers from a fixed list. */
function canvasOf(children: any[]): any {
	return {
		tagName: "DIV",
		closest: () => null,
		contains: (node: any) => children.includes(node),
		querySelectorAll: (selector: string) =>
			selector === ".is-component" ? children.filter((c) => c.classList.contains("is-component")) : children,
	};
}

describe("leaving the mods panel's hidden copy alone", () => {
	test("an element inside it is recognised", () => {
		expect(inProbe(el("div", { within: [".docs-Stage-probe"] }))).toBe(true);
	});

	test("an element outside it is not, and neither is nothing", () => {
		expect(inProbe(el("div"))).toBe(false);
		expect(inProbe(null)).toBe(false);
		expect(inProbe(undefined)).toBe(false);
	});

	test("it is not marked, though it holds a real component root", () => {
		const hidden = el("button-s6owl5-bd", { imba: true, within: [".docs-Stage-probe"] });
		const shown = el("button-s6owl5-bd", { imba: true });
		expect(markComponents(canvasOf([hidden, shown]), IDS)).toBe(1);
		expect(hidden.classes.has("is-component")).toBe(false);
		expect(shown.classes.has("is-component")).toBe(true);
	});
});

describe("marking the components in a canvas", () => {
	test("a component root is marked and its own parts are not", () => {
		const host = el("button-s6owl5-bd", { imba: true });
		const part = el("button-content-s6owl5-ao", { imba: true });
		const plain = el("span");
		expect(markComponents(canvasOf([host, part, plain]), IDS)).toBe(1);
		expect(host.classes.has("is-component")).toBe(true);
		expect(part.classes.has("is-component")).toBe(false);
		expect(plain.classes.has("is-component")).toBe(false);
	});

	test("an id with a dash of its own is marked", () => {
		const host = el("action-bar-x1y2z3-cd", { imba: true });
		expect(markComponents(canvasOf([host]), IDS)).toBe(1);
	});

	test("the docs' own preview wrapper is not a component", () => {
		const wrapper = el("button-preview-z1acisov-ah", { imba: true });
		expect(markComponents(canvasOf([wrapper]), IDS)).toBe(0);
	});

	test("a mark is taken off when the element stops being one", () => {
		const host = el("button-s6owl5-bd", { imba: true });
		markComponents(canvasOf([host]), IDS);
		expect(host.classes.has("is-component")).toBe(true);
		// the same element, asked about a registry that no longer has it
		markComponents(canvasOf([host]), ["combo-box"]);
		expect(host.classes.has("is-component")).toBe(false);
	});

	test("clearing takes every mark off", () => {
		const host = el("button-s6owl5-bd", { imba: true });
		const canvas = canvasOf([host]);
		markComponents(canvas, IDS);
		clearComponentMarks(canvas);
		expect(host.classes.has("is-component")).toBe(false);
	});

	test("no canvas is not an error", () => {
		expect(markComponents(null, IDS)).toBe(0);
		expect(() => clearComponentMarks(undefined)).not.toThrow();
	});
});

describe("what an element is called", () => {
	test("Imba's hash segments are dropped", () => {
		expect(nameOf(el("button-content-s6owl5-ao", { imba: true }))).toBe("button-content");
	});

	test("a plain element is its tag", () => {
		expect(nameOf(el("DIV"))).toBe("div");
		// a web component that Imba did not make keeps its whole name
		expect(nameOf(el("my-widget-thing"))).toBe("my-widget-thing");
	});
});

/** A stage and an element at known positions, with a computed style that answers in pixels. */
function scene(
	rect: { top: number; left: number; width: number; height: number },
	style: Record<string, string> = {},
	{ imba = false, tagName = "div", stageTop = 0, stageHeight = 400 } = {},
) {
	const element = {
		...el(tagName, { imba }),
		getBoundingClientRect: () => ({ ...rect, right: rect.left + rect.width, bottom: rect.top + rect.height }),
	};
	const stage = {
		getBoundingClientRect: () => ({ top: stageTop, left: 0, width: 800, height: stageHeight }),
	} as any;
	const view = {
		devicePixelRatio: 1,
		getComputedStyle: () => ({ getPropertyValue: (name: string) => style[name] ?? "0px" }) as any,
	};
	return { element: element as any, stage, view };
}

describe("measuring an element", () => {
	test("the border box comes out in the stage's coordinates", () => {
		const { element, stage, view } = scene({ top: 150, left: 60, width: 100, height: 32 }, {}, { stageTop: 100 });
		const m = measure(element, stage, IDS, view);
		expect(m.border).toEqual({ top: 50, left: 60, width: 100, height: 32 });
	});

	test("margin goes outwards and padding and content go inwards", () => {
		const { element, stage, view } = scene(
			{ top: 100, left: 100, width: 100, height: 50 },
			{
				"margin-top": "10px",
				"margin-right": "10px",
				"margin-bottom": "10px",
				"margin-left": "10px",
				"border-top-width": "2px",
				"border-right-width": "2px",
				"border-bottom-width": "2px",
				"border-left-width": "2px",
				"padding-top": "5px",
				"padding-right": "5px",
				"padding-bottom": "5px",
				"padding-left": "5px",
			},
		);
		const m = measure(element, stage, IDS, view);
		expect(m.margin).toEqual({ top: 90, left: 90, width: 120, height: 70 });
		expect(m.border).toEqual({ top: 100, left: 100, width: 100, height: 50 });
		expect(m.padding).toEqual({ top: 102, left: 102, width: 96, height: 46 });
		expect(m.content).toEqual({ top: 107, left: 107, width: 86, height: 36 });
	});

	test("a box narrower than its own padding does not go negative", () => {
		const { element, stage, view } = scene(
			{ top: 0, left: 0, width: 4, height: 4 },
			{ "padding-left": "20px", "padding-right": "20px" },
		);
		expect(measure(element, stage, IDS, view).content.width).toBe(0);
	});

	test("lengths snap to whole device pixels", () => {
		const { element, stage } = scene({ top: 10.3, left: 0, width: 100.4, height: 20 });
		const view = { devicePixelRatio: 2, getComputedStyle: () => ({ getPropertyValue: () => "0px" }) as any };
		const m = measure(element, stage, IDS, view);
		// 10.3 → 10.5 at 2×, not 10: a line on a half device pixel is one crisp row, not two faint ones
		expect(m.border.top).toBe(10.5);
		expect(m.border.width).toBe(100.5);
	});

	test("the chip reports the border box, rounded", () => {
		const { element, stage, view } = scene({ top: 0, left: 0, width: 100.6, height: 31.4 });
		const m = measure(element, stage, IDS, view);
		expect(m.width).toBe(101);
		expect(m.height).toBe(31);
	});

	test("a component root is named by its id, a part by its tag", () => {
		const root = scene({ top: 0, left: 0, width: 10, height: 10 }, {}, { imba: true, tagName: "button-s6owl5-bd" });
		expect(measure(root.element, root.stage, IDS, root.view).componentId).toBe("button");
		expect(measure(root.element, root.stage, IDS, root.view).name).toBe("button");

		const part = scene(
			{ top: 0, left: 0, width: 10, height: 10 },
			{},
			{ imba: true, tagName: "button-content-s6owl5-ao" },
		);
		expect(measure(part.element, part.stage, IDS, part.view).componentId).toBe(null);
		expect(measure(part.element, part.stage, IDS, part.view).name).toBe("button-content");
	});

	test("the chip faces away from the stage edge it is nearest", () => {
		const low = scene({ top: 350, left: 0, width: 10, height: 10 }, {}, { stageHeight: 400 });
		expect(measure(low.element, low.stage, IDS, low.view).side).toBe("top");
		const high = scene({ top: 20, left: 0, width: 10, height: 10 }, {}, { stageHeight: 400 });
		expect(measure(high.element, high.stage, IDS, high.view).side).toBe("bottom");
	});
});

describe("whether a ring is worth drawing", () => {
	test("all zero is not", () => {
		expect(anyEdge({ top: 0, right: 0, bottom: 0, left: 0 })).toBe(false);
	});

	test("one non-zero value is", () => {
		expect(anyEdge({ top: 0, right: 0, bottom: 4, left: 0 })).toBe(true);
		// a negative margin counts: it is the thing you most want to see
		expect(anyEdge({ top: -8, right: 0, bottom: 0, left: 0 })).toBe(true);
	});
});

describe("finding what the cursor is over", () => {
	const inside = el("span");
	const canvas = canvasOf([inside]);

	test("the innermost element under the point", () => {
		expect(elementAt(10, 10, canvas, { elementFromPoint: () => inside })).toBe(inside);
	});

	test("the canvas itself is nothing to measure", () => {
		expect(elementAt(10, 10, canvas, { elementFromPoint: () => canvas })).toBe(null);
	});

	test("nothing under the point, and anything outside the canvas", () => {
		expect(elementAt(10, 10, canvas, { elementFromPoint: () => null })).toBe(null);
		expect(elementAt(10, 10, canvas, { elementFromPoint: () => el("div") })).toBe(null);
	});

	test("the hidden copy is not offered", () => {
		const hidden = el("span", { within: [".docs-Stage-probe"] });
		const withHidden = canvasOf([hidden]);
		expect(elementAt(10, 10, withHidden, { elementFromPoint: () => hidden })).toBe(null);
	});
});

describe("stepping up the tree", () => {
	// span inside button-content inside button inside the canvas
	const canvas = canvasOf([]);
	const host = el("button-s6owl5-bd", { imba: true, parent: canvas });
	const content = el("button-content-s6owl5-ao", { imba: true, parent: host });
	const span = el("span", { parent: content });

	test("zero steps is the element itself", () => {
		expect(stepUp(span, 0, canvas)).toBe(span);
	});

	test("one step skips the plain elements and lands on Imba's nearest", () => {
		expect(stepUp(span, 1, canvas)).toBe(content);
		expect(stepUp(span, 2, canvas)).toBe(host);
	});

	test("more steps than there are ancestors parks at the outermost", () => {
		expect(stepUp(span, 9, canvas)).toBe(host);
	});

	test("an element with no Imba ancestors stays put", () => {
		const loose = el("span", { parent: canvas });
		expect(stepUp(loose, 3, canvas)).toBe(loose);
	});

	test("the walk stops at the canvas rather than escaping the stage", () => {
		const outer = el("app-root-aaaaaa-bb", { imba: true });
		const canvasInside = { ...canvasOf([]), parentElement: outer };
		const child = el("span", { parent: canvasInside });
		expect(stepUp(child, 1, canvasInside)).toBe(child);
	});
});
