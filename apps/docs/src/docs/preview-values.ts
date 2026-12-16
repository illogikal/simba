/**
 * What the playground changed since the last render.
 *
 * A preview that pushes every value on every render fights the component: the axes a colour
 * control writes as it is dragged are fields of the playground's too, so the next render would
 * put the handle back where the preset left it — and turning something unrelated on, `disabled`
 * say, would drag the handle back with it. Pushing only what moved leaves the rest alone.
 *
 * Returns null when nothing changed, so the caller can skip the update altogether.
 */
export function changedValues(
	before: Record<string, unknown>,
	after: Record<string, unknown>,
): Record<string, unknown> | null {
	const changed: Record<string, unknown> = {};
	let any = false;
	for (const key of Object.keys(after)) {
		if (before[key] !== after[key]) {
			changed[key] = after[key];
			any = true;
		}
	}
	// a value the playground dropped goes back to the store's own default
	for (const key of Object.keys(before)) {
		if (!(key in after)) {
			changed[key] = null;
			any = true;
		}
	}
	return any ? changed : null;
}
