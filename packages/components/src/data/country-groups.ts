/**
 * Named sets of countries, for restricting a form or a picker to where you actually ship.
 *
 *   <AddressForm countries='eu'>
 *   <AddressForm countries='europe,GB,CH'>      # a group and extra codes together
 *   <CountryPicker only='caribbean'>
 *
 * Two kinds of group live here and they are sourced differently, which is the thing to understand
 * before adding one.
 *
 * **Continents** are derived — `country-continents.ts` is generated from countries-list, and the
 * seven continent groups are just a filter over it. Nothing to maintain.
 *
 * **Everything else is written out by hand**, and deliberately so. The obvious source for UN
 * sub-regions (so "Caribbean" would come free) is world-countries, which is **ODbL**: share-alike,
 * and bundling it could oblige anyone who uses this library to license their derived database the
 * same way. So the named groups are authored, which bounds them: each is short enough that someone
 * can read it and say whether it is right, and each says where its membership comes from. A group
 * nobody can audit is worse than no group.
 *
 * These are memberships, not geography, so they change — the EU has lost a member within living
 * memory. Each carries a `checked` date and `data:check` will say when one is due.
 */
import { CONTINENT_OF, type ContinentCode, countriesOn } from "./country-continents";
import type { DataSource, Entry, PackOptions } from "./pack";
import { toOptions } from "./pack";

export const source: DataSource = {
	authority: "Continents from countries-list; the named groups are authored, see each entry",
	url: "",
	version: "",
	retrieved: "2026-12-25",
	cadence: "years",
	checkedBy: "manual",
	note: "Memberships change; geography does not. The authored groups are what needs rechecking.",
};

export type Group = {
	/** What `countries=` accepts, lower case. */
	readonly id: string;
	/** Where the membership comes from, so it can be checked against something. */
	readonly authority: string;
	readonly checked: string;
	readonly codes: readonly string[];
};

/** Continent groups, filtered from the derived mapping rather than written out. */
const CONTINENT_IDS: Readonly<Record<string, ContinentCode>> = {
	africa: "AF",
	antarctica: "AN",
	asia: "AS",
	europe: "EU",
	"north-america": "NA",
	oceania: "OC",
	"south-america": "SA",
};

/**
 * Authored memberships.
 *
 * Kept to the ones a shipping or billing form actually asks for. The temptation is to add every
 * trade bloc; the test applied here is whether someone would plausibly write `countries='…'` with
 * it, not whether it exists.
 */
const AUTHORED: readonly Group[] = [
	{
		id: "eu",
		authority: "European Union member states (27 since the UK left in 2020)",
		checked: "2026-12-25",
		codes: [
			"AT",
			"BE",
			"BG",
			"CY",
			"CZ",
			"DE",
			"DK",
			"EE",
			"ES",
			"FI",
			"FR",
			"GR",
			"HR",
			"HU",
			"IE",
			"IT",
			"LT",
			"LU",
			"LV",
			"MT",
			"NL",
			"PL",
			"PT",
			"RO",
			"SE",
			"SI",
			"SK",
		],
	},
	{
		id: "eea",
		authority: "European Economic Area: the EU plus Iceland, Liechtenstein and Norway",
		checked: "2026-12-25",
		codes: [], // filled below from `eu`, so the two cannot drift apart
	},
	{
		id: "caribbean",
		authority: "UN M49 region 029, written out because the machine-readable source is ODbL",
		checked: "2026-12-25",
		codes: [
			"AG",
			"AI",
			"AW",
			"BB",
			"BL",
			"BQ",
			"BS",
			"CU",
			"CW",
			"DM",
			"DO",
			"GD",
			"GP",
			"HT",
			"JM",
			"KN",
			"KY",
			"LC",
			"MF",
			"MQ",
			"MS",
			"PR",
			"SX",
			"TC",
			"TT",
			"VC",
			"VG",
			"VI",
		],
	},
	{
		id: "gcc",
		authority: "Gulf Cooperation Council",
		checked: "2026-12-25",
		codes: ["AE", "BH", "KW", "OM", "QA", "SA"],
	},
	{
		id: "asean",
		authority: "Association of Southeast Asian Nations",
		checked: "2026-12-25",
		codes: ["BN", "ID", "KH", "LA", "MM", "MY", "PH", "SG", "TH", "VN"],
	},
	{
		id: "usmca",
		authority: "United States–Mexico–Canada Agreement, the successor to NAFTA",
		checked: "2026-12-25",
		codes: ["CA", "MX", "US"],
	},
	{
		id: "nordics",
		authority: "Nordic Council members",
		checked: "2026-12-25",
		codes: ["DK", "FI", "IS", "NO", "SE"],
	},
	{
		id: "dach",
		authority: "The German-speaking market, as it is normally meant: Germany, Austria, Switzerland",
		checked: "2026-12-25",
		codes: ["AT", "CH", "DE"],
	},
];

const byId = new Map<string, Group>();
for (const group of AUTHORED) byId.set(group.id, group);

// The EEA is the EU plus three, expressed as such so adding a member to one adds it to both.
{
	const eu = byId.get("eu")!;
	const eea = byId.get("eea")!;
	byId.set("eea", { ...eea, codes: [...eu.codes, "IS", "LI", "NO"].sort() });
}

for (const [id, continent] of Object.entries(CONTINENT_IDS)) {
	byId.set(id, {
		id,
		authority: "Derived from countries-list; see country-continents.ts",
		checked: source.retrieved,
		codes: countriesOn(continent),
	});
}

export const GROUPS: ReadonlyMap<string, Group> = byId;

/** Every group name `countries=` will accept, sorted. */
export const GROUP_IDS: readonly string[] = [...byId.keys()].sort();

/**
 * Turn a `countries=` value into country codes.
 *
 * Accepts group names and bare country codes in the same string, so `'europe,GB'` and
 * `'eu,CH,NO'` both work — a market plus the one or two extras it always comes with is the common
 * case, and making people choose between a group and a list would mean they just write the list.
 *
 * Unknown entries are dropped rather than throwing: a typo in a prop should narrow a picker oddly,
 * not take the page down. `GROUP_IDS` is exported so a test or a form can check up front.
 */
export function resolveCountries(value: string | readonly string[]): string[] {
	const parts = (Array.isArray(value) ? value : String(value).split(",")).map((p) => p.trim()).filter(Boolean);
	const out: string[] = [];
	const seen = new Set<string>();
	for (const part of parts) {
		const group = byId.get(part.toLowerCase());
		const codes = group ? group.codes : /^[A-Za-z]{2}$/.test(part) ? [part.toUpperCase()] : [];
		for (const code of codes) {
			if (seen.has(code)) continue;
			seen.add(code);
			out.push(code);
		}
	}
	return out;
}

/** Is this a country we have a continent for? Useful for spotting a mistyped code. */
export const isKnownCountry = (code: string): boolean => code.toUpperCase() in CONTINENT_OF;

/** The groups themselves, for a picker that chooses a market rather than a country. */
export function entries(): Entry[] {
	return GROUP_IDS.map((id) => ({ value: id, label: `${id} (${byId.get(id)!.codes.length})` }));
}

export function groupOptions(o: PackOptions = {}): string {
	return toOptions(entries(), { sort: false, ...o });
}
