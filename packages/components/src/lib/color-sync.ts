/**
 * Keeping a `color` prop and a control's own numbers in step.
 *
 * A color area holds a hue and two positions; a wheel holds a hue; a slider holds a fraction.
 * The color is what falls out of those, which is why it started life as a view. A page that
 * wants to hand one of these a color has no way in through the numbers, though — it has a
 * color, not a hue and a chroma — so `color` is a field these components both read and write.
 *
 * Two directions through one value needs a rule, or the two ends fight: whoever moved last wins.
 * If `color` has changed since this was last run, a page set it, and the numbers follow. If it
 * has not but the numbers have, the reader moved the control, and `color` follows. After a page's
 * color is taken it is written back in the component's own format, so `rebeccapurple` becomes
 * `#663399` — the same bargain the color field makes when a value settles.
 */

export interface SyncableColorStore {
	color: string;
	/** the color the control's own numbers come out as */
	derivedColor: string;
	setColor(text: string): unknown;
	set(key: string, value: unknown): unknown;
}

/** Where a tag keeps what it last saw, so the two directions can be told apart. */
export interface ColorSyncBox {
	last: string | null;
}

export function colorSyncBox(): ColorSyncBox {
	return { last: null };
}

/** Returns true when something was written, so the caller knows to commit. */
export function syncColor(store: SyncableColorStore, box: ColorSyncBox): boolean {
	const derived = store.derivedColor;
	const given = store.color ?? "";

	// First time through: a color the page supplied wins over the numbers' default, because the
	// page saying `color='#2680eb'` meant to start there. With none given, the numbers publish.
	if (box.last === null) {
		if (given && given !== derived) {
			store.setColor(given);
			box.last = given;
			return true;
		}
		if (given !== derived) {
			store.set("color", derived);
			box.last = derived;
			return true;
		}
		box.last = given;
		return false;
	}

	if (given !== box.last) {
		// A color that already matches what the control is showing is not news, even though the
		// text changed: it is this component's own color coming back round, usually through a
		// page that listened to `change` and wrote it down. Applying it anyway would send it
		// through the parser and out again, and hex has eight bits a channel — a handle nudged
		// one step along would land slightly off where the arrow key put it.
		if (given !== derived) store.setColor(given);
		box.last = given;
		return true;
	}
	if (derived !== given) {
		store.set("color", derived);
		box.last = derived;
		return true;
	}
	return false;
}
