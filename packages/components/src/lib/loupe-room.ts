/**
 * Whether a loupe above a handle at this point would be drawn off the top of the window.
 *
 * The bubble is the whole point of the loupe — it shows the colour the handle is covering — so
 * one that goes off the edge shows nothing, and the controls turn it over instead.
 *
 * `needed` is how much room it wants above the handle: the bubble's own height, measured from
 * the element where there is one, and about five handles' worth before it has been drawn.
 */
export function loupeWouldOverflow(handleTop: number, needed: number): boolean {
	if (!Number.isFinite(handleTop)) return false;
	return handleTop < needed;
}

/** How much room the loupe inside this handle wants above it. */
export function loupeRoom(handle: Element | null | undefined): number {
	const fallback = 88;
	if (!handle || typeof handle.querySelector !== "function") return fallback;
	const bubble = handle.querySelector(".spectrum-ColorLoupe");
	const height = bubble?.getBoundingClientRect().height ?? 0;
	// the bubble's own height, the little gap it sits above the handle by, and some room over
	// that; a missing one falls back to about five handles' worth
	return height > 0 ? height + 24 : fallback;
}
