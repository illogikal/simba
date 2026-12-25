/**
 * Name prefixes and suffixes.
 *
 * The shortest list a form can get away with, and deliberately so. A prefix field is one of the
 * places where a long list does harm: it is almost never required, it carries assumptions about
 * marital status that many people would rather not state, and every entry added is another row
 * someone has to read past. `PREFIXES` is the common six; `SUFFIXES` is generational and the two
 * post-nominals most often asked for. Anything beyond that, a form should take as free text.
 */
import { type DataSource, type Entry, type PackOptions, toOptions } from "./pack";

export const source: DataSource = {
	authority: "Authored for this library",
	url: "",
	version: "",
	retrieved: "2026-12-25",
	cadence: "never",
	checkedBy: "fixed",
	note: "No standard exists; this is a deliberately short list, not an attempt at a complete one.",
};

export const PREFIXES: readonly Entry[] = [
	{ value: "mr", label: "Mr" },
	{ value: "ms", label: "Ms" },
	{ value: "mrs", label: "Mrs" },
	{ value: "mx", label: "Mx" },
	{ value: "dr", label: "Dr" },
	{ value: "prof", label: "Prof" },
];

export const SUFFIXES: readonly Entry[] = [
	{ value: "jr", label: "Jr" },
	{ value: "sr", label: "Sr" },
	{ value: "ii", label: "II" },
	{ value: "iii", label: "III" },
	{ value: "iv", label: "IV" },
	{ value: "phd", label: "PhD" },
	{ value: "md", label: "MD" },
];

export function prefixOptions(o: PackOptions = {}): string {
	return toOptions(PREFIXES, { sort: false, ...o });
}

export function suffixOptions(o: PackOptions = {}): string {
	return toOptions(SUFFIXES, { sort: false, ...o });
}
