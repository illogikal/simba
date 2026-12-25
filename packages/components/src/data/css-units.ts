/**
 * CSS length units, grouped by what they are relative to.
 *
 * This one does move, slowly and only by growing: `dvh`, `svh`, `lvh` and the container units
 * arrived long after `em` and `px`. Nothing is ever taken away, so a value stored against an
 * older list stays valid.
 *
 * `%` is in the list and is not a length — it is a percentage, and some properties take it where
 * a length would go and some do not. It is here because a spacing field wants to offer it.
 */
import { type DataSource, type Entry, type PackOptions, toOptions } from "./pack";

export const source: DataSource = {
	authority: "CSS Values and Units Module Level 4",
	url: "https://www.w3.org/TR/css-values-4/#lengths",
	version: "Level 4",
	retrieved: "2026-12-25",
	cadence: "years",
	checkedBy: "manual",
	note: "Append-only: units are added, never withdrawn.",
};

export const UNITS: readonly Entry[] = [
	{ value: "px", label: "px — pixels", section: "Absolute" },
	{ value: "cm", label: "cm — centimetres", section: "Absolute" },
	{ value: "mm", label: "mm — millimetres", section: "Absolute" },
	{ value: "in", label: "in — inches", section: "Absolute" },
	{ value: "pt", label: "pt — points", section: "Absolute" },
	{ value: "pc", label: "pc — picas", section: "Absolute" },
	{ value: "em", label: "em — the element's font size", section: "Relative to type" },
	{ value: "rem", label: "rem — the root font size", section: "Relative to type" },
	{ value: "ex", label: "ex — the font's x-height", section: "Relative to type" },
	{ value: "ch", label: "ch — the width of a zero", section: "Relative to type" },
	{ value: "cap", label: "cap — the font's cap height", section: "Relative to type" },
	{ value: "lh", label: "lh — the element's line height", section: "Relative to type" },
	{ value: "rlh", label: "rlh — the root line height", section: "Relative to type" },
	{ value: "vw", label: "vw — 1% of the viewport width", section: "Relative to the viewport" },
	{ value: "vh", label: "vh — 1% of the viewport height", section: "Relative to the viewport" },
	{ value: "vmin", label: "vmin — the smaller of vw and vh", section: "Relative to the viewport" },
	{ value: "vmax", label: "vmax — the larger of vw and vh", section: "Relative to the viewport" },
	{ value: "svh", label: "svh — the small viewport height", section: "Relative to the viewport" },
	{ value: "lvh", label: "lvh — the large viewport height", section: "Relative to the viewport" },
	{ value: "dvh", label: "dvh — the dynamic viewport height", section: "Relative to the viewport" },
	{ value: "cqw", label: "cqw — 1% of the container width", section: "Relative to a container" },
	{ value: "cqh", label: "cqh — 1% of the container height", section: "Relative to a container" },
	{ value: "cqi", label: "cqi — 1% of the container inline size", section: "Relative to a container" },
	{ value: "cqb", label: "cqb — 1% of the container block size", section: "Relative to a container" },
	{ value: "%", label: "% — a percentage of the property's own basis", section: "Other" },
];

export function unitOptions(o: PackOptions = {}): string {
	return toOptions(UNITS, { sort: false, ...o });
}
