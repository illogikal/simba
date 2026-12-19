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
