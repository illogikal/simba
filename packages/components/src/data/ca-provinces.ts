/**
 * Canada: ten provinces and three territories, by Canada Post abbreviation.
 *
 * Unchanged since Nunavut was carved out of the Northwest Territories in 1999, and the
 * abbreviations have not moved since the 1980s.
 *
 * Names come in Canada's two official languages: French for a `locale` that is French (`fr`,
 * `fr-CA`, and the page's own language when no locale is given), English otherwise. Seven of the
 * thirteen differ — Colombie-Britannique, Nouveau-Brunswick, Terre-Neuve-et-Labrador,
 * Nouvelle-Écosse, Île-du-Prince-Édouard, Québec and Territoires du Nord-Ouest — and the
 * territories' heading is "Territoires". The abbreviations are the same in both: Canada Post's
 * symbols are bilingual.
 */
import { type DataSource, type Entry, type PackOptions, toOptions } from "./pack";

/** The provinces' and territories' official French names, where they differ from the English. */
const FRENCH: Record<string, string> = {
	BC: "Colombie-Britannique",
	NB: "Nouveau-Brunswick",
	NL: "Terre-Neuve-et-Labrador",
	NS: "Nouvelle-Écosse",
	PE: "Île-du-Prince-Édouard",
	QC: "Québec",
	NT: "Territoires du Nord-Ouest",
};

export const source: DataSource = {
	authority: "Canada Post province and territory symbols",
	url: "https://www.canadapost-postescanada.ca/cpc/en/support/kb/sending/general-information/how-to-address-mail-and-parcels",
	version: "",
	retrieved: "2026-12-25",
	cadence: "never",
	checkedBy: "fixed",
};

export const PROVINCES: readonly Entry[] = [
	{ value: "AB", label: "Alberta" },
	{ value: "BC", label: "British Columbia" },
	{ value: "MB", label: "Manitoba" },
	{ value: "NB", label: "New Brunswick" },
	{ value: "NL", label: "Newfoundland and Labrador" },
	{ value: "NS", label: "Nova Scotia" },
	{ value: "ON", label: "Ontario" },
	{ value: "PE", label: "Prince Edward Island" },
	{ value: "QC", label: "Quebec" },
	{ value: "SK", label: "Saskatchewan" },
];

export const TERRITORIES: readonly Entry[] = [
	{ value: "NT", label: "Northwest Territories", section: "Territories" },
	{ value: "NU", label: "Nunavut", section: "Territories" },
	{ value: "YT", label: "Yukon", section: "Territories" },
];

export const ALL: readonly Entry[] = [...PROVINCES, ...TERRITORIES];

/** Whether a locale, or the page's own language when none is given, is French. */
function isFrench(locale?: string): boolean {
	const tag = locale || new Intl.Collator().resolvedOptions().locale;
	return /^fr\b/i.test(tag);
}

/** The thirteen, named in English or, for a French `locale`, in French. */
export function entries(locale?: string): Entry[] {
	if (!isFrench(locale)) return [...ALL];
	return ALL.map((e) => ({
		...e,
		label: FRENCH[e.value] ?? e.label,
		...(e.section ? { section: "Territoires" } : {}),
	}));
}

export function provinceOptions(o: PackOptions = {}): string {
	return toOptions(entries(o.locale), o);
}
