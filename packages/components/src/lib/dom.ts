/**
 * Questions about elements that a tool drawing over the page has to answer: is this one of ours,
 * which of its ancestors is, where do I draw a line so it lands on a pixel, and which side does a
 * label go.
 *
 * They live here rather than in the docs app because the second caller is a different app. The
 * stage tools (STAGE-TOOLS-PLAN.md) need all four; so does an inspector in any builder — what is
 * under the cursor, which component owns it, how to outline it, where to put its label.
 */

/**
 * Whether an element is an Imba tag instance.
 *
 * Imba puts a numeric `__F` on every tag it makes, as an own property, and on nothing else: not on
 * a plain `<div>`, not on the real `<button>` inside a simba Button, not on its labels.
 *
 * **Presence, not value.** `__F` is a bitfield — `commit` ORs `$EL_RENDERING$` in and masks it out
 * again — so the number changes with render state. A Button's three elements all read `555` at
 * rest, which makes `=== 555` look correct right up until something is mid-render.
 *
 * It says "Imba made this", not "this is a component": a component's internal `<self>` roots carry
 * it too. Telling those apart needs the component's own id — see `isComponentRoot`.
 */
export function isImbaElement(node: unknown): boolean {
	return typeof (node as { __F?: unknown } | null)?.__F === "number";
}

/**
 * The element itself if Imba made it, otherwise its nearest ancestor that Imba made, or null.
 *
 * The distinction from walking from the parent matters: a tool following the cursor is usually
 * handed the element under it, and that element is often the one it wants. `imba-spectrum`'s
 * `getFirstImbaAncestor` starts at `parentElement` and so always skips it.
 */
export function imbaHost(node: Element | null | undefined): Element | null {
	let at: Element | null = node ?? null;
	while (at) {
		if (isImbaElement(at)) return at;
		at = at.parentElement;
	}
	return null;
}

/**
 * An element and everything above it, outermost first.
 *
 * Outermost first because that is the order a breadcrumb reads in — "Card, Flex, Button" — which
 * is what an inspector does with it. Pass `only` to keep just the elements that interest you,
 * `isImbaElement` being the obvious one.
 */
export function ancestorsOf(node: Element | null | undefined, only?: (el: Element) => boolean): Element[] {
	const chain: Element[] = [];
	let at: Element | null = node ?? null;
	while (at) {
		if (!only || only(at)) chain.unshift(at);
		at = at.parentElement;
	}
	return chain;
}

/**
 * A length snapped to whole device pixels.
 *
 * A line drawn at a rounded CSS pixel lands half a device pixel off on a 2× screen, and the
 * browser renders it as two faint rows rather than one crisp one — which on an overlay meant to
 * show you exactly where an edge is, is the one thing it must not do.
 */
export function roundByDPR(value: number, view: { devicePixelRatio?: number } | null = globalThis): number {
	const ratio = view?.devicePixelRatio || 1;
	return Math.round(value * ratio) / ratio;
}

/** Which side of `within` a box at `rect` sits in, and therefore which way a label should face. */
export type Side = "top" | "bottom";

/**
 * Where to put a label for `rect` so it stays inside `within`: below when there is room above,
 * above when there is not.
 *
 * `within` is a rect rather than the window on purpose. The original compared against
 * `window.innerHeight`, which is right for a popover and wrong for anything drawn inside a panel:
 * a stage scrolled halfway off screen would flip every label at once, though nothing inside it had
 * moved relative to anything else.
 */
export function sideWithin(rect: { top: number; height: number }, within: { top: number; height: number }): Side {
	const middle = within.top + within.height / 2;
	return rect.top >= middle ? "top" : "bottom";
}

/**
 * Whether a point is inside a rect, with the edges counting as inside.
 *
 * `elementFromPoint` answers what is under a point; this answers whether a point is under
 * something, which is the question when deciding if the cursor has left the thing being measured.
 */
export function pointIn(
	x: number,
	y: number,
	rect: { top: number; right: number; bottom: number; left: number },
): boolean {
	return y >= rect.top && y <= rect.bottom && x >= rect.left && x <= rect.right;
}

/**
 * Which component an Imba element is the root of, or null if it is one of a component's own parts.
 *
 * Imba names every tag it makes after the tag plus two hashed segments — `button-s6owl5-bd` — and
 * gives a component's internal `<self>` roots the same treatment, so `isImbaElement` cannot tell
 * them apart and no stylesheet can name either. Dropping the two hash segments leaves the tag, and
 * a tag that is one of the ids you know about is a component root:
 *
 *     button-s6owl5-bd          → "button"          an id
 *     button-content-s6owl5-ao  → "button-content"  a part
 *     action-bar-x1y2z3-cd      → "action-bar"      an id with a dash of its own
 *
 * `ids` is the list the caller knows — the docs' `docIds`, or a builder's own manifest.
 *
 * The two-trailing-segments shape is an Imba internal, so this is the fragile half of the test and
 * the reason it runs after `isImbaElement` rather than instead of it: it is only ever asked about
 * elements Imba made, never about ordinary markup whose tag happens to contain a dash. If the
 * shape ever changes this answers null for everything, quietly, so keep a test that something in a
 * rendered page is recognised.
 */
export function componentIdOf(node: Element | null | undefined, ids: Iterable<string>): string | null {
	if (!isImbaElement(node)) return null;
	const parts = (node as Element).tagName.toLowerCase().split("-");
	if (parts.length < 3) return null; // a tag plus its two hashed segments, at least
	const tag = parts.slice(0, -2).join("-");
	for (const id of ids) if (id === tag) return id;
	return null;
}
