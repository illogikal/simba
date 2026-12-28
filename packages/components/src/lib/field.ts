/**
 * What every simba field shares: how it says whether what it holds is right or wrong, and the
 * ARIA that goes with it.
 *
 * One `validation` prop rather than two booleans. A field cannot be valid and invalid at the
 * same time, and a pair of booleans lets a page say it is: the enum makes the impossible state
 * impossible, keeps `aria-invalid` in one place, and leaves room for a third state later
 * (Spectrum has no "warning" field today, but its buttons do). `neutral` is the default, which
 * is what a field looks like before anybody has checked it — not "valid".
 */
export const VALIDATION_STATES = ["valid", "invalid", "neutral"] as const;

export type ValidationState = (typeof VALIDATION_STATES)[number];

/** What `aria-invalid` should be, or null when the attribute shouldn't be there at all. */
export function ariaInvalidFor(state: string): "true" | "false" | null {
	if (state === "invalid") return "true";
	// a field a page has checked and is happy with says so; one nobody has checked says nothing
	if (state === "valid") return "false";
	return null;
}

/**
 * A field's contextual help (the ⓘ in its `contextualHelp` slot): the wrapper shows, and the label
 * makes room for it on its line, only when the slot holds something. A custom element can't ask
 * CSS whether a slot is filled (and Imba's CSS has no `:has`), so the field marks both after it
 * renders.
 */
export function markFieldHelp(help: Element | null | undefined, label: Element | null | undefined): void {
	// rendered on a server there is no DOM to mark: the wrapper stays hidden until the browser's render
	if (!help || typeof help.classList?.add !== "function") return;
	// an element in it, not the comments Imba leaves where an empty slot is
	// (Imba's server DOM gives its nodes no nodeType: an element there is what has attributes and
	// a name; an empty slot's fragment has attributes but no name)
	const filled = Array.from(help.childNodes ?? []).some(
		(node: any) =>
			node.nodeType === 1 || (node.nodeType === undefined && node.attributes !== undefined && !!node.nodeName),
	);
	// add and remove rather than toggle(name, force): Imba's server DOM ignores the force
	help.classList[filled ? "add" : "remove"]("is-filled");
	label?.classList[filled ? "add" : "remove"]("isn-FieldLabel--withHelp");
}
