/**
 * Calendar systems the engine can format dates in.
 *
 * Ships nothing: `Intl.supportedValuesOf("calendar")` is the list and `DisplayNames` names each
 * one — "Buddhist Calendar", "Islamic Calendar (tabular, civil epoch)". How many there are depends
 * on the engine's CLDR, which is why no count is written down here.
 *
 * These are the values `new Intl.DateTimeFormat(locale, { calendar })` accepts, so a picker built
 * on this pack feeds straight into date formatting.
 */
import { type DataSource, type Entry, nameIn, type PackOptions, toOptions } from "./pack";

export const source: DataSource = {
	authority: "The engine's own CLDR, via Intl.supportedValuesOf",
	url: "https://tc39.es/ecma402/#sec-intl.supportedvaluesof",
	version: "",
	retrieved: "2026-12-25",
	cadence: "never",
	checkedBy: "intl-calendar",
	note: "Ships no data: the engine is the list.",
};

export function codes(): string[] {
	try {
		return [...Intl.supportedValuesOf("calendar")];
	} catch {
		// an engine without supportedValuesOf still formats dates; "gregory" is the one it will have
		return ["gregory"];
	}
}

export function entries(locale?: string): Entry[] {
	return codes().map((value) => ({ value, label: nameIn("calendar", value, locale) }));
}

export function calendarOptions(o: PackOptions = {}): string {
	return toOptions(entries(o.locale), o);
}
