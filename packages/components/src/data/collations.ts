/**
 * Collations — the order a language sorts in.
 *
 * `phonebk` is German phone-book order, where ä sorts with ae; `pinyin` and `stroke` are two
 * different right answers for Chinese; `emoji` groups emoji the way CLDR does. These are the
 * values `new Intl.Collator(locale, { collation })` accepts.
 *
 * Ships nothing. As with numbering systems there is no `DisplayNames` type, so the label is the
 * code. This is a developer-facing pack — the rows are settings, not places — so a bare code is
 * the honest label rather than an invented English phrase.
 *
 * Two of the codes are not sort orders at all: `standard` and `search` are reserved by the
 * specification and rejected by `Intl.Collator`, so they are filtered out.
 */
import { type DataSource, type Entry, type PackOptions, toOptions } from "./pack";

export const source: DataSource = {
	authority: "The engine's own CLDR, via Intl.supportedValuesOf",
	url: "https://tc39.es/ecma402/#sec-intl.supportedvaluesof",
	version: "",
	retrieved: "2026-12-25",
	cadence: "never",
	checkedBy: "intl-collation",
	note: "Ships no data; labels are the codes, as CLDR has no names for these.",
};

/** The two the specification reserves and `Intl.Collator` refuses. */
const RESERVED = new Set(["standard", "search"]);

export function codes(): string[] {
	try {
		return [...Intl.supportedValuesOf("collation")].filter((c) => !RESERVED.has(c));
	} catch {
		return [];
	}
}

export function entries(): Entry[] {
	return codes().map((value) => ({ value, label: value }));
}

export function collationOptions(o: PackOptions = {}): string {
	return toOptions(entries(), o);
}
