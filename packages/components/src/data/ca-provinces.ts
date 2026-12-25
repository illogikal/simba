/**
 * Canada: ten provinces and three territories, by Canada Post abbreviation.
 *
 * Unchanged since Nunavut was carved out of the Northwest Territories in 1999, and the
 * abbreviations have not moved since the 1980s. Names are in English; the French ones differ for
 * only three (Québec, Nouveau-Brunswick, Nouvelle-Écosse) and a half-translated list reads worse
 * than an untranslated one — pass `only` and your own labels if a form needs French.
 */
import { type DataSource, type Entry, type PackOptions, toOptions } from "./pack";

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

export function provinceOptions(o: PackOptions = {}): string {
	return toOptions(ALL, o);
}
