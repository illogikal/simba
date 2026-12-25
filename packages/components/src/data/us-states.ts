/**
 * The United States: 50 states, the District of Columbia, and the five inhabited territories.
 *
 * Hard-coded, and expected to stay that way. The fiftieth state was admitted in 1959 and the
 * USPS codes have not moved since; this is the rare pack with nothing to go stale. Names are in
 * English because they are proper nouns — CLDR does translate a few ("California" is "Kalifornien"
 * in German) but most are unchanged, and a half-translated list reads worse than an untranslated
 * one.
 *
 * The territories are a separate list rather than a flag, because which of them a form wants
 * depends entirely on the form. A shipping address usually wants them; a "state of incorporation"
 * usually does not. `STATES` is the 50, `TERRITORIES` is the five, `DC` is on its own, and
 * `stateOptions()` gives all three with the territories under their own heading.
 */
import { type DataSource, type Entry, type PackOptions, toOptions } from "./pack";

export const source: DataSource = {
	authority: "USPS state and territory abbreviations",
	url: "https://pe.usps.com/text/pub28/28apb.htm",
	version: "",
	retrieved: "2026-12-25",
	cadence: "never",
	checkedBy: "fixed",
};

/** The 50 states. */
export const STATES: readonly Entry[] = [
	{ value: "AL", label: "Alabama" },
	{ value: "AK", label: "Alaska" },
	{ value: "AZ", label: "Arizona" },
	{ value: "AR", label: "Arkansas" },
	{ value: "CA", label: "California" },
	{ value: "CO", label: "Colorado" },
	{ value: "CT", label: "Connecticut" },
	{ value: "DE", label: "Delaware" },
	{ value: "FL", label: "Florida" },
	{ value: "GA", label: "Georgia" },
	{ value: "HI", label: "Hawaii" },
	{ value: "ID", label: "Idaho" },
	{ value: "IL", label: "Illinois" },
	{ value: "IN", label: "Indiana" },
	{ value: "IA", label: "Iowa" },
	{ value: "KS", label: "Kansas" },
	{ value: "KY", label: "Kentucky" },
	{ value: "LA", label: "Louisiana" },
	{ value: "ME", label: "Maine" },
	{ value: "MD", label: "Maryland" },
	{ value: "MA", label: "Massachusetts" },
	{ value: "MI", label: "Michigan" },
	{ value: "MN", label: "Minnesota" },
	{ value: "MS", label: "Mississippi" },
	{ value: "MO", label: "Missouri" },
	{ value: "MT", label: "Montana" },
	{ value: "NE", label: "Nebraska" },
	{ value: "NV", label: "Nevada" },
	{ value: "NH", label: "New Hampshire" },
	{ value: "NJ", label: "New Jersey" },
	{ value: "NM", label: "New Mexico" },
	{ value: "NY", label: "New York" },
	{ value: "NC", label: "North Carolina" },
	{ value: "ND", label: "North Dakota" },
	{ value: "OH", label: "Ohio" },
	{ value: "OK", label: "Oklahoma" },
	{ value: "OR", label: "Oregon" },
	{ value: "PA", label: "Pennsylvania" },
	{ value: "RI", label: "Rhode Island" },
	{ value: "SC", label: "South Carolina" },
	{ value: "SD", label: "South Dakota" },
	{ value: "TN", label: "Tennessee" },
	{ value: "TX", label: "Texas" },
	{ value: "UT", label: "Utah" },
	{ value: "VT", label: "Vermont" },
	{ value: "VA", label: "Virginia" },
	{ value: "WA", label: "Washington" },
	{ value: "WV", label: "West Virginia" },
	{ value: "WI", label: "Wisconsin" },
	{ value: "WY", label: "Wyoming" },
];

/** Not a state, and asked for on almost every address form. */
export const DC: Entry = { value: "DC", label: "District of Columbia" };

/** The five inhabited territories. */
export const TERRITORIES: readonly Entry[] = [
	{ value: "AS", label: "American Samoa", section: "Territories" },
	{ value: "GU", label: "Guam", section: "Territories" },
	{ value: "MP", label: "Northern Mariana Islands", section: "Territories" },
	{ value: "PR", label: "Puerto Rico", section: "Territories" },
	{ value: "VI", label: "U.S. Virgin Islands", section: "Territories" },
];

/**
 * The military "states" a US address can carry: APO/FPO mail is addressed to one of these three
 * rather than to a state. Off by default — most forms do not want them, and the ones that do
 * know they want them.
 */
export const MILITARY: readonly Entry[] = [
	{ value: "AA", label: "Armed Forces Americas", section: "Armed Forces" },
	{ value: "AE", label: "Armed Forces Europe", section: "Armed Forces" },
	{ value: "AP", label: "Armed Forces Pacific", section: "Armed Forces" },
];

export const ALL: readonly Entry[] = [...STATES, DC, ...TERRITORIES];

export function stateOptions(o: PackOptions & { military?: boolean } = {}): string {
	const rows = o.military ? [...ALL, ...MILITARY] : ALL;
	return toOptions(rows, o);
}
