/**
 * The NATO phonetic alphabet: the words used to read letters aloud over a bad line.
 *
 * Unchanged since 1956, which makes this the most stable list in the library. The spellings are
 * the official ones and two of them look like mistakes and are not: "Alfa" and "Juliett" are
 * spelt that way on purpose, because "Alpha" invites a silent PH and "Juliet" a silent T for
 * speakers whose language has them.
 */
import { type DataSource, type Entry, type PackOptions, toOptions } from "./pack";

export const source: DataSource = {
	authority: "ICAO/NATO phonetic alphabet",
	url: "https://www.icao.int/Pages/AlphabetRadiotelephony.aspx",
	version: "1956",
	retrieved: "2026-12-25",
	cadence: "never",
	checkedBy: "fixed",
};

export const LETTERS: readonly Entry[] = [
	{ value: "A", label: "Alfa" },
	{ value: "B", label: "Bravo" },
	{ value: "C", label: "Charlie" },
	{ value: "D", label: "Delta" },
	{ value: "E", label: "Echo" },
	{ value: "F", label: "Foxtrot" },
	{ value: "G", label: "Golf" },
	{ value: "H", label: "Hotel" },
	{ value: "I", label: "India" },
	{ value: "J", label: "Juliett" },
	{ value: "K", label: "Kilo" },
	{ value: "L", label: "Lima" },
	{ value: "M", label: "Mike" },
	{ value: "N", label: "November" },
	{ value: "O", label: "Oscar" },
	{ value: "P", label: "Papa" },
	{ value: "Q", label: "Quebec" },
	{ value: "R", label: "Romeo" },
	{ value: "S", label: "Sierra" },
	{ value: "T", label: "Tango" },
	{ value: "U", label: "Uniform" },
	{ value: "V", label: "Victor" },
	{ value: "W", label: "Whiskey" },
	{ value: "X", label: "X-ray" },
	{ value: "Y", label: "Yankee" },
	{ value: "Z", label: "Zulu" },
];

/** Spell a word out: "SIMBA" becomes "Sierra India Mike Bravo Alfa". */
export function spell(text: string): string {
	return [...text.toUpperCase()].map((ch) => LETTERS.find((l) => l.value === ch)?.label ?? ch).join(" ");
}

export function natoOptions(o: PackOptions = {}): string {
	// Sorting is off by default: the alphabet is already in the only order it has.
	return toOptions(LETTERS, { sort: false, ...o });
}
