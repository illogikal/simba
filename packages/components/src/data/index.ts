/**
 * The register of packs: what kinds there are, and how to get the options for one.
 *
 * This is what `<DataPicker kind='countries'>` looks in, and what `bun run data:check` walks. It
 * is the one place that imports every pack, so importing *this* costs you all of them — a page
 * that wants one pack imports the pack. The register exists for the things that genuinely need
 * to know about all of them: the picker's `kind` prop, the docs page, and the staleness check.
 */
import * as bloodTypes from "./blood-types";
import * as caProvinces from "./ca-provinces";
import * as calendars from "./calendars";
import * as collations from "./collations";
import * as continents from "./continents";
import * as countries from "./countries";
import * as cssColors from "./css-colors";
import * as cssUnits from "./css-units";
import * as currencies from "./currencies";
import * as dialingCodes from "./dialing-codes";
import * as keyboardKeys from "./keyboard-keys";
import * as languages from "./languages";
import * as measures from "./measures";
import * as natoAlphabet from "./nato-alphabet";
import * as numberingSystems from "./numbering-systems";
import type { DataSource, PackOptions } from "./pack";
import * as salutations from "./salutations";
import * as timeZones from "./time-zones";
import * as usStates from "./us-states";

export type { Cadence, CheckedBy, DataSource, Entry, PackOptions } from "./pack";
export { nameIn, toOptions } from "./pack";

export type Pack = {
	/** What `kind=` takes. */
	readonly id: string;
	/** What it is, in one line, for the docs page and `data:check`. */
	readonly about: string;
	readonly source: DataSource;
	/** The option string, filtered as asked. */
	readonly options: (o?: PackOptions) => string;
	/** How many rows it has, where that can be known without a browser. */
	readonly count?: number;
	/**
	 * An icon for each row, `{value}` standing for its value: a country's flag
	 * (`flags:{value}`, from simba/icon-sets' flag packs). A DataPicker draws it unless `icons` is off.
	 */
	readonly optionIcon?: string;
	/**
	 * What stands in for `{value}` in `optionIcon`, when it isn't the row's value itself: a
	 * currency's issuing country. `""` draws no icon on that row.
	 */
	readonly optionIconValue?: (value: string) => string;
};

/** A country's flag, by the row's ISO code. */
const FLAG = "flags:{value}";

export const PACKS: readonly Pack[] = [
	{
		id: "countries",
		about: "Every country, by ISO 3166-1 code, named in the page's language",
		source: countries.source,
		options: (o) => countries.countryOptions(o),
		count: countries.CODES.length,
		optionIcon: FLAG,
	},
	{
		id: "us-states",
		about: "US states, DC and the inhabited territories",
		source: usStates.source,
		options: (o) => usStates.stateOptions(o),
		count: usStates.ALL.length,
	},
	{
		id: "time-zones",
		about: "IANA time zones, with the offset each is on today",
		source: timeZones.source,
		options: (o) => timeZones.timeZoneOptions(o),
	},
	{
		id: "ca-provinces",
		about: "Canada's provinces and territories",
		source: caProvinces.source,
		options: (o) => caProvinces.provinceOptions(o),
		count: caProvinces.ALL.length,
	},
	{
		id: "continents",
		about: "The seven continents",
		source: continents.source,
		options: (o) => continents.continentOptions(o),
		count: continents.CONTINENTS.length,
	},
	{
		id: "world-regions",
		about: "UN M49 world regions, under the continent each sits in",
		source: continents.source,
		options: (o) => continents.regionOptions(o),
		count: continents.REGIONS.length,
	},
	{
		id: "css-colors",
		about: "The CSS named colours, by hex value",
		source: cssColors.source,
		options: (o) => cssColors.colorOptions(o),
		count: cssColors.COLORS.length,
	},
	{
		id: "css-units",
		about: "CSS length units, by what they are relative to",
		source: cssUnits.source,
		options: (o) => cssUnits.unitOptions(o),
		count: cssUnits.UNITS.length,
	},
	{
		id: "measures",
		about: "Units of measure, named in the page's language",
		source: measures.source,
		options: (o) => measures.measureOptions(o),
		count: measures.MEASURES.length + measures.UNCONVERTIBLE.length,
	},
	{
		id: "nato-alphabet",
		about: "The NATO phonetic alphabet",
		source: natoAlphabet.source,
		options: (o) => natoAlphabet.natoOptions(o),
		count: natoAlphabet.LETTERS.length,
	},
	{
		id: "blood-types",
		about: "The eight ABO/Rh blood groups",
		source: bloodTypes.source,
		options: (o) => bloodTypes.bloodTypeOptions(o),
		count: bloodTypes.BLOOD_TYPES.length,
	},
	{
		id: "name-prefixes",
		about: "Name prefixes, deliberately a short list",
		source: salutations.source,
		options: (o) => salutations.prefixOptions(o),
		count: salutations.PREFIXES.length,
	},
	{
		id: "name-suffixes",
		about: "Generational and post-nominal name suffixes",
		source: salutations.source,
		options: (o) => salutations.suffixOptions(o),
		count: salutations.SUFFIXES.length,
	},
	{
		id: "currencies",
		about: "Circulating currencies, named in the page's language",
		source: currencies.source,
		options: (o) => currencies.currencyOptions(o),
		count: currencies.CODES.length,
		optionIcon: FLAG,
		optionIconValue: currencies.flagFor,
	},
	{
		id: "languages",
		about: "Languages by ISO 639-1 code, nameable in any language including their own",
		source: languages.source,
		options: (o) => languages.languageOptions(o),
		count: languages.CODES.length,
	},
	{
		id: "calendars",
		about: "Calendar systems the engine can format dates in",
		source: calendars.source,
		options: (o) => calendars.calendarOptions(o),
	},
	{
		id: "numbering-systems",
		about: "Numbering systems, each shown in its own digits",
		source: numberingSystems.source,
		options: (o) => numberingSystems.numberingSystemOptions(o),
	},
	{
		id: "collations",
		about: "Collations — the order a language sorts in",
		source: collations.source,
		options: (o) => collations.collationOptions(o),
	},
	{
		id: "dialing-codes",
		about: "International dialing codes, by country",
		source: dialingCodes.source,
		options: (o) => dialingCodes.dialingCodeOptions(o),
		count: Object.keys(dialingCodes.CODES).length,
		optionIcon: FLAG,
	},
	{
		id: "keyboard-keys",
		about: "Named keyboard keys, by their KeyboardEvent.key value",
		source: keyboardKeys.source,
		options: (o) => keyboardKeys.keyOptions(o),
		count: keyboardKeys.KEYS.length,
	},
];

export const packFor = (id: string): Pack | undefined => PACKS.find((p) => p.id === id);

/** Every `kind` a DataPicker will answer to. */
export const PACK_IDS = PACKS.map((p) => p.id);

export {
	bloodTypes,
	calendars,
	caProvinces,
	collations,
	continents,
	countries,
	cssColors,
	cssUnits,
	currencies,
	dialingCodes,
	keyboardKeys,
	languages,
	measures,
	natoAlphabet,
	numberingSystems,
	salutations,
	timeZones,
	usStates,
};
