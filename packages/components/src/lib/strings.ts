/**
 * The words components use when an app doesn't give its own: the ProgressCircle's label and
 * the word a pending Button adds to its name ("Save pending"). They're English; an app in
 * another language sets them once, before it creates its stores:
 *
 *   import { setStrings } from 'simba'
 *   setStrings(loading: 'Wird geladen …', pending: 'läuft', selected: 'ausgewählt', ago: 'her')
 *
 * A store created afterwards starts with the new words; one created before keeps its own.
 */
export const strings = {
	/** ProgressCircle's default `label` */
	loading: "Loading…",
	/** Button's default `pendingLabel` */
	pending: "pending",
	/** what a multiple-pick ComboBox's field reads once more than one row is picked */
	selected: "selected",
	/**
	 * the word a Countdown adds once it is past its moment and counting up. The numbers and
	 * their units are already on screen, so this is the pastness alone — English puts it after
	 * them ("3 days ago"), which is where the component draws it, so a language that marks the
	 * past with a preposition wants whichever of its words goes last ("her", "atrás", "前").
	 */
	ago: "ago",
};

export type Strings = typeof strings;

export function setStrings(next: Partial<Strings>): void {
	Object.assign(strings, next);
}
