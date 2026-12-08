/**
 * The words components use when an app doesn't give its own: the ProgressCircle's label and
 * the word a pending Button adds to its name ("Save pending"). They're English; an app in
 * another language sets them once, before it creates its stores:
 *
 *   import { setStrings } from 'simba'
 *   setStrings(loading: 'Wird geladen …', pending: 'läuft')
 *
 * A store created afterwards starts with the new words; one created before keeps its own.
 */
export const strings = {
	/** ProgressCircle's default `label` */
	loading: "Loading…",
	/** Button's default `pendingLabel` */
	pending: "pending",
};

export type Strings = typeof strings;

export function setStrings(next: Partial<Strings>): void {
	Object.assign(strings, next);
}
