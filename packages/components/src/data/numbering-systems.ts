/**
 * Numbering systems — the digits a number is written with.
 *
 * `latn` is 0123456789, `arab` is ٠١٢٣٤٥٦٧٨٩, `deva` is ०१२३४५६७८९. These are the values
 * `new Intl.NumberFormat(locale, { numberingSystem })` accepts.
 *
 * Ships nothing, and unlike most packs the label is not a translated name: `DisplayNames` has no
 * type for numbering systems, so there is no CLDR name to ask for. Rather than invent English
 * names for seventy-odd systems, each row shows its code beside a sample of its own digits —
 * which is more use than a name anyway, because the digits are what you are choosing.
 */
import { type DataSource, type Entry, type PackOptions, toOptions } from "./pack";

export const source: DataSource = {
	authority: "The engine's own CLDR, via Intl.supportedValuesOf",
	url: "https://tc39.es/ecma402/#sec-intl.supportedvaluesof",
	version: "",
	retrieved: "2026-12-25",
	cadence: "never",
	checkedBy: "intl-numbering",
	note: "Ships no data; labels are sample digits, since CLDR has no names for these.",
};

export function codes(): string[] {
	try {
		return [...Intl.supportedValuesOf("numberingSystem")];
	} catch {
		return ["latn"];
	}
}

/** What 0–9 look like in this system, or an empty string if the engine will not use it. */
export function digits(system: string): string {
	try {
		const f = new Intl.NumberFormat("en", { numberingSystem: system, useGrouping: false });
		// each digit formatted on its own: formatting one number drops any leading zero, so a
		// sample built that way is missing the very digit people look for first
		return Array.from({ length: 10 }, (_, d) => f.format(d)).join("");
	} catch {
		return "";
	}
}

export function entries(): Entry[] {
	return codes().map((value) => {
		const sample = digits(value);
		return { value, label: sample ? `${value} — ${sample}` : value };
	});
}

export function numberingSystemOptions(o: PackOptions = {}): string {
	return toOptions(entries(), o);
}
