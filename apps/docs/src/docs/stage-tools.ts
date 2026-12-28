/**
 * The maths and the DOM walking behind the stage's two inspection aids (STAGE-TOOLS-PLAN.md).
 *
 * Kept out of `doc-page.imba` because none of it is rendering: it reads elements and returns
 * numbers, which means it can be tested without a browser or a page. The page's job is to call
 * these when the cursor moves and draw what comes back.
 */

import { componentIdOf, isImbaElement, roundByDPR, type Side, sideWithin } from "simba/dom";

/**
 * The hidden copy of the preview the mods panel probes, which both tools must leave alone.
 *
 * It lives *inside* the canvas — the stage renders the preview twice, and the second copy is a
 * sibling of the first rather than of the canvas — so scoping a walk to the canvas is not enough
 * on its own. Every function here skips its subtree.
 */
const PROBE = ".docs-Stage-probe";

/** Whether an element is inside the mods panel's hidden copy. */
export function inProbe(el: Element | null | undefined): boolean {
	return !!el?.closest?.(PROBE);
}

/**
 * Marks each of simba's own component roots in `canvas` with `.is-component`, and clears the mark
 * from anything that is no longer one.
 *
 * CSS cannot do this: the build hash in a tag's name changes with every build, so there is nothing
 * stable for a stylesheet to select. Returns how many were marked — zero from a canvas that has a
 * preview in it means `componentIdOf`'s assumption about tag names has stopped holding, which is
 * what the e2e guard watches for.
 *
 * The walk is cheap and bounded: it looks only at elements Imba made, which for a Button is three
 * of the six in the subtree, and skips the hidden probe copy entirely.
 */
export function markComponents(canvas: Element | null | undefined, ids: Iterable<string>): number {
	if (!canvas) return 0;
	const known = [...ids];
	let marked = 0;
	for (const el of canvas.querySelectorAll("*")) {
		if (inProbe(el)) continue;
		const is = isImbaElement(el) && componentIdOf(el, known) !== null;
		el.classList.toggle("is-component", is);
		if (is) marked += 1;
	}
	return marked;
}

/** Takes every `.is-component` mark off, for when the toggle goes off. */
export function clearComponentMarks(canvas: Element | null | undefined): void {
	if (!canvas) return;
	for (const el of canvas.querySelectorAll(".is-component")) el.classList.remove("is-component");
}

/** One side's four values, in the order a box model is drawn. */
export interface Edges {
	top: number;
	right: number;
	bottom: number;
	left: number;
}

/** A rect in the overlay's own coordinates: offsets from the stage's top-left corner. */
export interface Box {
	top: number;
	left: number;
	width: number;
	height: number;
}

/** Everything the overlay needs to draw one element, already in the overlay's coordinates. */
export interface Measurement {
	/** What to call it in the chip: the component's id where it is one, else the tag name. */
	name: string;
	/** The component id, when this element is a component root. */
	componentId: string | null;
	/** Border box, content box, and the two rings around them. */
	border: Box;
	content: Box;
	margin: Box;
	padding: Box;
	/** The margin and padding values themselves, for the edge labels. */
	margins: Edges;
	paddings: Edges;
	/** The size the chip reports: the border box, rounded for display. */
	width: number;
	height: number;
	/** Which way the chip faces so it stays inside the stage. */
	side: Side;
}

const SIDES = ["top", "right", "bottom", "left"] as const;

function edgesFrom(style: CSSStyleDeclaration, prefix: string, suffix = ""): Edges {
	const read = (side: string) => Number.parseFloat(style.getPropertyValue(`${prefix}-${side}${suffix}`)) || 0;
	return { top: read("top"), right: read("right"), bottom: read("bottom"), left: read("left") };
}

/** Whether any of the four values is non-zero — an all-zero ring is not worth drawing. */
export function anyEdge(edges: Edges): boolean {
	return SIDES.some((side) => edges[side] !== 0);
}

/**
 * Everything the overlay needs to draw `el`, measured against `stage`.
 *
 * Positions come out relative to the stage because that is what the overlay is positioned against
 * — a sibling of the canvas rather than a child of it, since the canvas can carry a CSS filter.
 * Every length is snapped to whole device pixels so a line does not render as two faint rows on a
 * 2× screen.
 *
 * `view` is the window, taken as an argument so a test can pass a fake one with a known
 * `devicePixelRatio` and `getComputedStyle`.
 */
export function measure(
	el: Element,
	stage: Element,
	ids: Iterable<string>,
	view: {
		devicePixelRatio?: number;
		getComputedStyle(el: Element): CSSStyleDeclaration;
	} = globalThis as never,
): Measurement {
	const rect = el.getBoundingClientRect();
	const base = stage.getBoundingClientRect();
	const style = view.getComputedStyle(el);

	const margins = edgesFrom(style, "margin");
	const borders = edgesFrom(style, "border", "-width");
	const paddings = edgesFrom(style, "padding");

	const round = (v: number) => roundByDPR(v, view);
	// The border box, in the stage's coordinates.
	const border: Box = {
		top: round(rect.top - base.top),
		left: round(rect.left - base.left),
		width: round(rect.width),
		height: round(rect.height),
	};
	// Outwards by the margins, inwards by borders and then padding.
	const margin: Box = {
		top: round(border.top - margins.top),
		left: round(border.left - margins.left),
		width: round(border.width + margins.left + margins.right),
		height: round(border.height + margins.top + margins.bottom),
	};
	const padding: Box = {
		top: round(border.top + borders.top),
		left: round(border.left + borders.left),
		width: round(Math.max(0, border.width - borders.left - borders.right)),
		height: round(Math.max(0, border.height - borders.top - borders.bottom)),
	};
	const content: Box = {
		top: round(padding.top + paddings.top),
		left: round(padding.left + paddings.left),
		width: round(Math.max(0, padding.width - paddings.left - paddings.right)),
		height: round(Math.max(0, padding.height - paddings.top - paddings.bottom)),
	};

	const componentId = componentIdOf(el, ids);
	return {
		name: componentId ?? nameOf(el),
		componentId,
		border,
		content,
		margin,
		padding,
		margins,
		paddings,
		width: Math.round(rect.width),
		height: Math.round(rect.height),
		side: sideWithin({ top: rect.top, height: rect.height }, { top: base.top, height: base.height }),
	};
}

/**
 * What to call an element that is not a component root.
 *
 * Imba's own tags get their hash segments dropped, so a component's internal part reads as
 * `button-content` rather than `button-content-s6owl5-ao`; everything else is its tag name as
 * written. A plain element keeps it simple — `div`, `span`, `button`.
 */
export function nameOf(el: Element): string {
	const tag = el.tagName.toLowerCase();
	if (!isImbaElement(el)) return tag;
	const parts = tag.split("-");
	return parts.length < 3 ? tag : parts.slice(0, -2).join("-");
}

/**
 * The element the cursor is over, or null when it is over nothing worth measuring.
 *
 * `elementFromPoint` rather than the event's target, so an element with `pointer-events: none`
 * under the cursor is still found — which is most of what a preview is made of. The canvas itself
 * and the stage's own furniture answer null: there is nothing useful to say about the box the
 * component is standing in.
 */
export function elementAt(
	x: number,
	y: number,
	canvas: Element,
	doc: { elementFromPoint(x: number, y: number): Element | null } = globalThis.document,
): Element | null {
	const found = doc.elementFromPoint(x, y);
	if (!found || found === canvas) return null;
	if (!canvas.contains(found) || inProbe(found)) return null;
	return found;
}

/**
 * `up` steps towards the root from `el`, stopping at the canvas.
 *
 * Only Imba's own elements count as steps, because stepping through a component's wrapper divs
 * one at a time is not what "up" means to someone looking at a component — they want the part,
 * then the component, then the component that holds it. Clamped to what is actually there, so
 * holding the key down parks at the outermost element rather than running off the top.
 */
export function stepUp(el: Element, up: number, canvas: Element): Element {
	if (up <= 0) return el;
	const chain: Element[] = [];
	let at: Element | null = el.parentElement;
	while (at && at !== canvas) {
		if (isImbaElement(at)) chain.push(at);
		at = at.parentElement;
	}
	if (!chain.length) return el;
	return chain[Math.min(up, chain.length) - 1] ?? el;
}
