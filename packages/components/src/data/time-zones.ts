/**
 * IANA time zones. This pack ships no data.
 *
 * `Intl.supportedValuesOf("timeZone")` is the list — how many depends on the engine's CLDR, which is
 * the point — and the browser
 * updates it as the tz database releases, several times a year. There is nothing here to go stale
 * and nothing to check: the one pack where the right answer is to ship an empty file and ask at
 * runtime.
 *
 * Offsets are worked out live rather than stored, because a stored offset is wrong for half the
 * year. `Intl.DateTimeFormat` with `timeZoneName: "longOffset"` gives the zone's offset *on a
 * given date*, which is the only form of the question that has an answer.
 *
 * Sections come free as well: an IANA id is `Area/Location`, so "Europe/Berlin" is already filed
 * under Europe without anyone deciding it.
 */
import { type DataSource, type Entry, type PackOptions, toOptions } from "./pack";

export const source: DataSource = {
	authority: "IANA time zone database, via the browser",
	url: "https://www.iana.org/time-zones",
	version: "whatever the browser carries",
	retrieved: "2026-12-25",
	cadence: "never",
	checkedBy: "intl-timezone",
	note: "Nothing is shipped; the browser is the source and keeps itself current.",
};

/** Every zone the browser knows, in its own order (which is alphabetical by id). */
export function codes(): string[] {
	const values = (Intl as unknown as { supportedValuesOf?: (k: string) => string[] }).supportedValuesOf;
	// Every browser this library supports has it; the guard is for a stray runtime without it,
	// where one zone the page can still use beats an exception.
	if (!values) return [current()];
	return values("timeZone");
}

/** The zone the visitor is actually in. */
export function current(): string {
	return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

/**
 * The offset a zone is on, on a given day: "GMT-05:00". Takes a date because the answer changes
 * twice a year in most of the world — asking for "the offset of America/New_York" without a date
 * is asking a question with two answers.
 */
export function offset(zone: string, on: Date = new Date(), locale?: string): string {
	const parts = new Intl.DateTimeFormat(locale, { timeZone: zone, timeZoneName: "longOffset" }).formatToParts(on);
	return parts.find((p) => p.type === "timeZoneName")?.value ?? "";
}

/** "Europe/Berlin" → "Berlin", and "America/Argentina/Buenos_Aires" → "Buenos Aires". */
export function place(zone: string): string {
	const tail = zone.slice(zone.lastIndexOf("/") + 1);
	return tail.replace(/_/g, " ");
}

/** "Europe/Berlin" → "Europe". The ids with no slash — UTC, GMT — go under "Other". */
export function area(zone: string): string {
	const at = zone.indexOf("/");
	return at < 0 ? "Other" : zone.slice(0, at).replace(/_/g, " ");
}

/**
 * Rows labelled the way a person reads a zone: the place, then the offset it is on today.
 * "Berlin (GMT+01:00)" rather than "Europe/Berlin", with the id kept as the value so what gets
 * stored is still the id.
 */
export function entries(o: { on?: Date; locale?: string; bare?: boolean } = {}): Entry[] {
	const on = o.on ?? new Date();
	return codes().map((value) => ({
		value,
		label: o.bare ? value : `${place(value)} (${offset(value, on, o.locale)})`,
		section: area(value),
	}));
}

export function timeZoneOptions(o: PackOptions & { on?: Date; bare?: boolean } = {}): string {
	return toOptions(entries(o), o);
}
