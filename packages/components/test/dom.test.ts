import { describe, expect, test } from "bun:test";
import { ancestorsOf, componentIdOf, imbaHost, isImbaElement, pointIn, roundByDPR, sideWithin } from "../src/lib/dom";

/** An element without a DOM: only the parts these functions read. */
function el(tagName: string, parent: any = null, imba = false): any {
	const made: any = { tagName: tagName.toUpperCase(), parentElement: parent };
	if (imba) made.__F = 555;
	return made;
}

describe("telling Imba's elements from everything else", () => {
	test("presence of __F, whatever its value", () => {
		expect(isImbaElement(el("button-s6owl5-bd", null, true))).toBe(true);
		// it is a bitfield: render state changes the number, so only presence can be tested
		expect(isImbaElement({ tagName: "X", __F: 0 })).toBe(true);
		expect(isImbaElement({ tagName: "X", __F: 1027 })).toBe(true);
	});

	test("anything else is not one", () => {
		expect(isImbaElement(el("div"))).toBe(false);
		expect(isImbaElement({ tagName: "X", __F: "555" })).toBe(false); // a string, not the flag
		expect(isImbaElement(null)).toBe(false);
		expect(isImbaElement(undefined)).toBe(false);
	});
});

describe("the nearest Imba element", () => {
	test("the element itself, when Imba made it", () => {
		const host = el("button-s6owl5-bd", null, true);
		expect(imbaHost(host)).toBe(host);
	});

	// The difference from walking up from the parent, which is what the original did: a tool
	// following the cursor is handed the element under it, and that is often the one it wants.
	test("the element itself is considered, not skipped", () => {
		const outer = el("card-aaaaaa-aa", null, true);
		const inner = el("button-s6owl5-bd", outer, true);
		expect(imbaHost(inner)).toBe(inner);
		expect(imbaHost(inner)).not.toBe(outer);
	});

	test("otherwise the nearest ancestor Imba made", () => {
		const host = el("button-s6owl5-bd", null, true);
		const label = el("span", el("button", host));
		expect(imbaHost(label)).toBe(host);
	});

	test("null when nothing above it is one", () => {
		expect(imbaHost(el("span", el("div")))).toBe(null);
		expect(imbaHost(null)).toBe(null);
	});
});

describe("the chain above an element", () => {
	const card = el("card-aaaaaa-aa", null, true);
	const flex = el("flex-bbbbbb-bb", card, true);
	const button = el("button-s6owl5-bd", flex, true);
	const inner = el("span", button);

	test("outermost first, so it reads as a breadcrumb", () => {
		expect(ancestorsOf(inner).map((e) => e.tagName.toLowerCase())).toEqual([
			"card-aaaaaa-aa",
			"flex-bbbbbb-bb",
			"button-s6owl5-bd",
			"span",
		]);
	});

	test("narrowed to the ones that matter", () => {
		expect(ancestorsOf(inner, isImbaElement).length).toBe(3);
	});

	test("nothing is an empty chain, not a throw", () => {
		expect(ancestorsOf(null)).toEqual([]);
	});
});

describe("which component an element is the root of", () => {
	const ids = ["button", "action-bar", "card", "table"];

	test("a component's own root", () => {
		expect(componentIdOf(el("button-s6owl5-bd", null, true), ids)).toBe("button");
	});

	test("an id with a dash of its own", () => {
		expect(componentIdOf(el("action-bar-x1y2z3-cd", null, true), ids)).toBe("action-bar");
	});

	// `<self.spectrum-Button-content>` is a second root inside Button and carries __F like any
	// other, which is exactly why the id list is needed to tell them apart.
	test("a part of a component is not a root", () => {
		expect(componentIdOf(el("button-content-s6owl5-ao", null, true), ids)).toBe(null);
	});

	test("a tag that is not a component at all", () => {
		expect(componentIdOf(el("button-preview-z1acisov-ah", null, true), ids)).toBe(null);
	});

	test("something Imba did not make is never a root, whatever it is called", () => {
		expect(componentIdOf(el("button-s6owl5-bd", null, false), ids)).toBe(null);
		expect(componentIdOf(el("button", null, false), ids)).toBe(null);
	});

	test("a tag with no room for two hashed segments", () => {
		expect(componentIdOf(el("button", null, true), ids)).toBe(null);
		expect(componentIdOf(el("button-x", null, true), ids)).toBe(null);
	});
});

describe("drawing on a pixel", () => {
	test("whole device pixels at 2x", () => {
		expect(roundByDPR(10.3, { devicePixelRatio: 2 })).toBe(10.5);
		expect(roundByDPR(10.2, { devicePixelRatio: 2 })).toBe(10);
	});

	test("whole pixels at 1x", () => {
		expect(roundByDPR(10.4, { devicePixelRatio: 1 })).toBe(10);
		expect(roundByDPR(10.6, { devicePixelRatio: 1 })).toBe(11);
	});

	test("a missing or nonsense ratio is treated as 1", () => {
		expect(roundByDPR(10.6, {})).toBe(11);
		expect(roundByDPR(10.6, { devicePixelRatio: 0 })).toBe(11);
		expect(roundByDPR(10.6, null)).toBe(11);
	});
});

describe("which side a label goes", () => {
	const stage = { top: 100, height: 400 }; // middle at 300

	test("below something in the upper half", () => {
		expect(sideWithin({ top: 150, height: 20 }, stage)).toBe("bottom");
	});

	test("above something in the lower half", () => {
		expect(sideWithin({ top: 350, height: 20 }, stage)).toBe("top");
	});

	// The reason it takes a rect rather than the window: a stage scrolled halfway off screen has
	// not moved anything relative to anything else inside it, and must not flip every label.
	test("scrolling the container does not flip what is inside it", () => {
		const onScreen = sideWithin({ top: 150, height: 20 }, { top: 100, height: 400 });
		const scrolled = sideWithin({ top: -250, height: 20 }, { top: -300, height: 400 });
		expect(scrolled).toBe(onScreen);
	});
});

describe("whether a point is inside a box", () => {
	const rect = { top: 10, right: 110, bottom: 60, left: 10 };

	test("inside, and on the edge", () => {
		expect(pointIn(50, 30, rect)).toBe(true);
		expect(pointIn(10, 10, rect)).toBe(true);
		expect(pointIn(110, 60, rect)).toBe(true);
	});

	test("outside on each side", () => {
		expect(pointIn(9, 30, rect)).toBe(false);
		expect(pointIn(111, 30, rect)).toBe(false);
		expect(pointIn(50, 9, rect)).toBe(false);
		expect(pointIn(50, 61, rect)).toBe(false);
	});
});
