/**
 * Continents and the UN's world regions.
 *
 * Two lists, because "continent" is a word with more than one answer. `CONTINENTS` is the seven
 * most English-speaking schooling teaches; `REGIONS` is the UN M49 grouping, which is what
 * statistics are usually filed under and which splits the Americas in two and Europe in four.
 * Neither is more correct than the other; they answer different questions.
 */
import { type DataSource, type Entry, type PackOptions, toOptions } from "./pack";

export const source: DataSource = {
	authority: "UN M49 standard country or area codes (for the regions)",
	url: "https://unstats.un.org/unsd/methodology/m49/",
	version: "",
	retrieved: "2026-12-25",
	cadence: "never",
	checkedBy: "fixed",
};

export const CONTINENTS: readonly Entry[] = [
	{ value: "AF", label: "Africa" },
	{ value: "AN", label: "Antarctica" },
	{ value: "AS", label: "Asia" },
	{ value: "EU", label: "Europe" },
	{ value: "NA", label: "North America" },
	{ value: "OC", label: "Oceania" },
	{ value: "SA", label: "South America" },
];

/** UN M49 regions, with the continent each sits under as its heading. */
export const REGIONS: readonly Entry[] = [
	{ value: "015", label: "Northern Africa", section: "Africa" },
	{ value: "011", label: "Western Africa", section: "Africa" },
	{ value: "017", label: "Middle Africa", section: "Africa" },
	{ value: "014", label: "Eastern Africa", section: "Africa" },
	{ value: "018", label: "Southern Africa", section: "Africa" },
	{ value: "143", label: "Central Asia", section: "Asia" },
	{ value: "030", label: "Eastern Asia", section: "Asia" },
	{ value: "034", label: "Southern Asia", section: "Asia" },
	{ value: "035", label: "South-Eastern Asia", section: "Asia" },
	{ value: "145", label: "Western Asia", section: "Asia" },
	{ value: "151", label: "Eastern Europe", section: "Europe" },
	{ value: "154", label: "Northern Europe", section: "Europe" },
	{ value: "039", label: "Southern Europe", section: "Europe" },
	{ value: "155", label: "Western Europe", section: "Europe" },
	{ value: "021", label: "Northern America", section: "Americas" },
	{ value: "029", label: "Caribbean", section: "Americas" },
	{ value: "013", label: "Central America", section: "Americas" },
	{ value: "005", label: "South America", section: "Americas" },
	{ value: "053", label: "Australia and New Zealand", section: "Oceania" },
	{ value: "054", label: "Melanesia", section: "Oceania" },
	{ value: "057", label: "Micronesia", section: "Oceania" },
	{ value: "061", label: "Polynesia", section: "Oceania" },
];

export function continentOptions(o: PackOptions = {}): string {
	return toOptions(CONTINENTS, o);
}

export function regionOptions(o: PackOptions = {}): string {
	return toOptions(REGIONS, o);
}
