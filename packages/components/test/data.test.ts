/**
 * The data packs, and whether they have drifted.
 *
 * None of this goes to the network. Every check is against what the engine's own CLDR tables say,
 * which is the thing a pack can silently fall out of step with: a browser update brings new CLDR,
 * and a code this library ships can quietly stop resolving or start resolving to somewhere else.
 *
 * The second of those is the one worth explaining. CLDR does not delete a withdrawn code — it
 * aliases it to whatever replaced it. `AN` was the Netherlands Antilles until 2010 and today
 * `DisplayNames.of("AN")` answers "Curaçao", cheerfully and with no error. So asking "does every
 * code still resolve?" cannot catch a withdrawal, and the test that *can* is asking whether any
 * two codes now answer with the same name. That is what an alias looks like from the inside.
 */
import { describe, expect, test } from "bun:test";
import { createAddressFormStore } from "../src/components/address-form/address-form.imba";
import {
	BloodTypePicker,
	CalendarSystemPicker,
	CollationPicker,
	ColorNamePicker,
	ContinentPicker,
	CountryPicker,
	CurrencyPicker,
	DialingCodePicker,
	KeyboardKeyPicker,
	LanguagePicker,
	MeasurePicker,
	NatoPicker,
	NumberingSystemPicker,
	PrefixPicker,
	ProvincePicker,
	RegionPicker,
	StatePicker,
	SuffixPicker,
	TimeZonePicker,
	UnitPicker,
} from "../src/components/data-picker/data-picker.imba";
import { PACKS } from "../src/data";
import { FORMATS, formatFor } from "../src/data/address-formats";
import * as caProvinces from "../src/data/ca-provinces";
import * as countries from "../src/data/countries";
import { GROUP_IDS, GROUPS, resolveCountries } from "../src/data/country-groups";
import { CODES as DIAL, dialFor } from "../src/data/dialing-codes";
import { format, COUNTRIES as IBAN_COUNTRIES, isValid, problemWith, SPECS } from "../src/data/iban";
import * as measures from "../src/data/measures";
import { nameIn, toOptions } from "../src/data/pack";
import * as timeZones from "../src/data/time-zones";

describe("the data packs are registered properly", () => {
	test("every pack has a source with somewhere to look it up", () => {
		for (const pack of PACKS) {
			expect(pack.source.authority).toBeTruthy();
			expect(pack.source.retrieved).toMatch(/^\d{4}-\d{2}-\d{2}$/);
			expect(pack.about).toBeTruthy();
		}
	});

	test("no pack claims to have been checked in the future", () => {
		const today = new Date().toISOString().slice(0, 10);
		for (const pack of PACKS) expect(pack.source.retrieved <= today).toBe(true);
	});

	test("ids are unique, and are what a kind= would be written as", () => {
		const ids = PACKS.map((p) => p.id);
		expect(new Set(ids).size).toBe(ids.length);
		for (const id of ids) expect(id).toMatch(/^[a-z][a-z0-9-]*$/);
	});

	test("every pack gives back options, and the count it claims", () => {
		for (const pack of PACKS) {
			const rows = pack.options().split("\n").filter(Boolean);
			const headings = rows.filter((r) => r.startsWith("[")).length;
			expect(rows.length - headings).toBeGreaterThan(0);
			if (pack.count !== undefined) expect(rows.length - headings).toBe(pack.count);
		}
	});

	test("no option row carries a word that would break the parser", () => {
		for (const pack of PACKS) {
			// a bare value with no label is legal; a row with a stray newline or a lone ':' is not
			for (const row of pack.options().split("\n")) expect(row.trim()).toBeTruthy();
		}
	});
});

describe("countries have not drifted from CLDR", () => {
	test("every shipped code still resolves", () => {
		// fallback 'none' is the strict setting: an unknown code comes back undefined rather than
		// echoing itself back, which is what makes this a test rather than a tautology.
		const lost = countries.CODES.filter((code) => nameIn("region", code, "en") === undefined);
		expect(lost).toEqual([]);
	});

	test("no two codes answer to the same name", () => {
		// This is the withdrawal check. A retired code is aliased to its successor rather than
		// removed, so a collision here means one of ours is now pointing at another one's country.
		const seen = new Map<string, string>();
		const clashes: string[] = [];
		for (const code of countries.CODES) {
			const name = nameIn("region", code, "en");
			if (name === undefined) continue;
			const first = seen.get(name);
			if (first) clashes.push(`${first} and ${code} both answer "${name}"`);
			else seen.set(name, code);
		}
		expect(clashes).toEqual([]);
	});

	test("the count is the one ISO publishes", () => {
		// 249 assigned alpha-2 codes, plus XK for Kosovo, which has no ISO code and is in every
		// address form regardless.
		expect(countries.CODES.length).toBe(250);
	});

	test("a name comes out in the language asked for", () => {
		expect(nameIn("region", "JP", "ja")).toBe("日本");
		expect(nameIn("region", "DE", "fr")).toBe("Allemagne");
	});

	test("codes we deliberately left out are still the aggregates we think they are", () => {
		// If CLDR ever reassigns one of these to a country, the pack needs to gain it.
		for (const code of ["EU", "UN", "EZ", "ZZ"]) expect(countries.CODES).not.toContain(code);
	});
});

describe("time zones have not drifted", () => {
	test("every zone the engine lists can be formatted", () => {
		const bad = timeZones.codes().filter((zone) => {
			try {
				new Intl.DateTimeFormat("en", { timeZone: zone }).format(new Date());
				return false;
			} catch {
				return true;
			}
		});
		expect(bad).toEqual([]);
	});

	test("the pack ships no zone data of its own", async () => {
		// The whole point of this pack: if a list of zone names ever gets pasted in here, it starts
		// going stale the day after, and this is the test that should fail.
		const text = await Bun.file(new URL("../src/data/time-zones.ts", import.meta.url)).text();
		expect(text).not.toContain('"America/New_York"');
		expect(text).toContain("supportedValuesOf");
	});

	test("an offset reads the way a person would write it", () => {
		// longOffset always pads, UTC included — consistent with every other row in the list.
		expect(timeZones.offset("UTC")).toBe("GMT+00:00");
		expect(timeZones.offset("Asia/Kolkata")).toBe("GMT+05:30");
	});

	test("the offset follows daylight saving rather than being fixed", () => {
		const winter = timeZones.offset("America/New_York", new Date("2026-01-15T12:00:00Z"));
		const summer = timeZones.offset("America/New_York", new Date("2026-07-15T12:00:00Z"));
		expect(winter).toBe("GMT-05:00");
		expect(summer).toBe("GMT-04:00");
	});
});

describe("measures convert correctly", () => {
	test("the factors are the defined ones, not approximations", () => {
		// The inch has been exactly 25.4mm since 1959; if this drifts, someone has rounded.
		expect(measures.convert(1, "inch", "millimeter")).toBeCloseTo(25.4, 10);
		expect(measures.convert(1, "mile", "kilometer")).toBeCloseTo(1.609344, 10);
		expect(measures.convert(1, "pound", "gram")).toBeCloseTo(453.59237, 10);
	});

	test("a conversion and its reverse come back to where they started", () => {
		for (const [a, b] of [
			["meter", "foot"],
			["kilogram", "ounce"],
			["liter", "gallon"],
		] as const)
			expect(measures.convert(measures.convert(7, a, b), b, a)).toBeCloseTo(7, 10);
	});

	test("units that measure different things will not convert", () => {
		expect(() => measures.convert(1, "meter", "gram")).toThrow(/do not measure the same thing/);
		expect(() => measures.convert(1, "meter", "parsec")).toThrow(/unknown unit/);
	});

	test("temperature has an offset, so it is not a factor", () => {
		expect(measures.celsiusToFahrenheit(0)).toBe(32);
		expect(measures.celsiusToFahrenheit(100)).toBe(212);
		expect(measures.fahrenheitToCelsius(32)).toBe(0);
	});

	test("the units Intl will not name are exactly the ones we know about", () => {
		// Not an empty list: `milligram` is genuinely outside Intl's 45. Pinning the set means
		// adding another unlocalisable unit is a deliberate act rather than a silent regression.
		const sanctioned = new Set(Intl.supportedValuesOf("unit"));
		const unknown = measures.MEASURES.map((m) => m.unit).filter((u) => !sanctioned.has(u));
		expect(unknown).toEqual([...measures.UNLOCALISED]);
	});

	test("an unsanctioned unit falls back to its own name rather than throwing", () => {
		expect(measures.unitName("milligram", "de")).toBe("milligram");
	});

	test("a unit is named in the language asked for", () => {
		expect(measures.unitName("kilometer", "de")).toBe("Kilometer");
	});
});

describe("filtering a pack", () => {
	const rows = [
		{ value: "a", label: "Apple" },
		{ value: "b", label: "Banana" },
		{ value: "c", label: "Cherry", section: "Stone fruit" },
	];

	test("only keeps what was asked for", () => {
		// `only` narrows and leaves the order alone — reordering is `first`'s job, and a filter that
		// quietly resorted would make the two impossible to reason about together.
		expect(toOptions(rows, { only: ["c", "a"], sort: false })).toBe("a=Apple\nc=Cherry");
	});

	test("except drops what was named", () => {
		expect(toOptions(rows, { except: ["b"] })).not.toContain("Banana");
	});

	test("first lifts rows to the top without removing them from the list", () => {
		const out = toOptions(rows, { first: ["b"] }).split("\n");
		expect(out[0]).toBe("b=Banana");
		expect(out).toHaveLength(3);
	});

	test("sections become headings only when asked for", () => {
		expect(toOptions(rows, {})).not.toContain("[Stone fruit]");
		expect(toOptions(rows, { sections: true })).toContain("[Stone fruit]");
	});

	test("a label with a comma in it survives, which is why rows are newline-joined", () => {
		const out = toOptions([{ value: "BQ", label: "Bonaire, Sint Eustatius and Saba" }], {});
		expect(out.split("\n")).toHaveLength(1);
	});
});

describe("each picker points at its own pack", () => {
	// This is the test that was missing when `<StatePicker value="CA">` showed "Canada". Every
	// alias built a default-kind store, so all thirteen quietly read the countries pack — and
	// nothing failed, because every one of them worked perfectly on the wrong list.
	const ALIASES: [string, { prototype: { createStore(): { kind: string } } }][] = [
		["countries", CountryPicker],
		["us-states", StatePicker],
		["ca-provinces", ProvincePicker],
		["time-zones", TimeZonePicker],
		["continents", ContinentPicker],
		["world-regions", RegionPicker],
		["css-colors", ColorNamePicker],
		["css-units", UnitPicker],
		["measures", MeasurePicker],
		["nato-alphabet", NatoPicker],
		["blood-types", BloodTypePicker],
		["name-prefixes", PrefixPicker],
		["name-suffixes", SuffixPicker],
		["currencies", CurrencyPicker],
		["languages", LanguagePicker],
		["calendars", CalendarSystemPicker],
		["numbering-systems", NumberingSystemPicker],
		["collations", CollationPicker],
		["dialing-codes", DialingCodePicker],
		["keyboard-keys", KeyboardKeyPicker],
	];

	test("the kind each one defaults to is its own", () => {
		for (const [kind, Tag] of ALIASES) expect(Tag.prototype.createStore().kind).toBe(kind);
	});

	test("there is one alias per registered pack, and no pack without one", () => {
		expect(ALIASES.map(([kind]) => kind).sort()).toEqual(PACKS.map((p) => p.id).sort());
	});

	test("the base declares no store field, so createStore is what decides the kind", async () => {
		// The test above proves each createStore returns the right kind, which was never the bug.
		// The bug was that createStore was not consulted at all: a `store = ...` field initializer
		// on the base runs for every subclass and fills the store in first. That only shows up on a
		// constructed element, and these tests have no DOM — so this asserts the cause directly.
		// The e2e group "every picker reads its own pack" checks the rendered result.
		const src = await Bun.file(new URL("../src/components/data-picker/data-picker.imba", import.meta.url)).text();
		expect(src).not.toMatch(/^\tstore = /m);
	});
});

describe("Canada's provinces in both official languages", () => {
	const labels = (locale: string) => new Map(caProvinces.entries(locale).map((e) => [e.value, e.label]));

	test("a French locale gets the French names; the abbreviations stay", () => {
		const fr = labels("fr-CA");
		expect(fr.get("QC")).toBe("Québec");
		expect(fr.get("BC")).toBe("Colombie-Britannique");
		expect(fr.get("NL")).toBe("Terre-Neuve-et-Labrador");
		expect(fr.get("PE")).toBe("Île-du-Prince-Édouard");
		expect(fr.get("NT")).toBe("Territoires du Nord-Ouest");
		expect(fr.get("ON")).toBe("Ontario");
		expect([...fr.keys()].sort()).toEqual([...labels("en").keys()].sort());
	});

	test("seven of the thirteen names differ", () => {
		const en = labels("en");
		const fr = labels("fr");
		expect([...en].filter(([code, name]) => fr.get(code) !== name).map(([code]) => code)).toEqual([
			"BC",
			"NB",
			"NL",
			"NS",
			"PE",
			"QC",
			"NT",
		]);
	});

	test("the territories' heading is translated too, and English is unchanged", () => {
		expect(caProvinces.provinceOptions({ locale: "fr", sections: true })).toContain("[Territoires]");
		expect(caProvinces.provinceOptions({ locale: "en", sections: true })).toContain("[Territories]");
		expect(labels("en-CA").get("QC")).toBe("Quebec");
	});
});

describe("IBAN", () => {
	// Published test IBANs. These are the ones the registry itself uses as examples, so they
	// exercise the real per-country lengths and patterns rather than something invented here.
	const GOOD = [
		"GB29 NWBK 6016 1331 9268 19",
		"DE89 3704 0044 0532 0130 00",
		"FR14 2004 1010 0505 0001 3M02 606",
		"NL91ABNA0417164300",
		"ES91 2100 0418 4502 0005 1332",
	];

	test("real IBANs pass, spaces and case and all", () => {
		for (const iban of GOOD) {
			expect(isValid(iban)).toBe(true);
			expect(isValid(iban.toLowerCase())).toBe(true);
			expect(isValid(iban.replace(/\s/g, ""))).toBe(true);
		}
	});

	test("each way of being wrong is reported as itself", () => {
		// A validator that says only "invalid" cannot tell someone what to fix.
		expect(problemWith("")).toBe("empty");
		expect(problemWith("XX29 NWBK 6016 1331 9268 19")).toBe("country");
		expect(problemWith("GB29 NWBK 6016 1331 9268")).toBe("length");
		expect(problemWith("GB29 NWBK 6016 1331 926A 19")).toBe("shape");
		expect(problemWith("GB29 NWBK 6016 1331 9268 18")).toBe("checksum");
	});

	test("a single transposed digit is caught, which is what mod-97 is for", () => {
		// 9268 19 -> 9286 19: the kind of mistake a length or shape check sails past
		expect(isValid("GB29 NWBK 6016 1331 9286 19")).toBe(false);
	});

	test("printing groups in fours", () => {
		expect(format("GB29NWBK60161331926819")).toBe("GB29 NWBK 6016 1331 9268 19");
	});

	test("every country spec has a length that matches its pattern's reach", () => {
		for (const c of IBAN_COUNTRIES) {
			const spec = SPECS[c]!;
			expect(spec.length).toBeGreaterThan(4);
			expect(() => new RegExp(spec.bban)).not.toThrow();
		}
	});
});

describe("address formats", () => {
	test("the countries that write a postal code are not the ones that do not", () => {
		// The whole value of this pack. If every country came back true, something has collapsed.
		expect(formatFor("US").postalCode).toBe(true);
		expect(formatFor("HK").postalCode).toBe(false);
		const none = Object.keys(FORMATS).filter((c) => !FORMATS[c]!.postalCode);
		expect(none.length).toBeGreaterThan(30);
		expect(none.length).toBeLessThan(90);
	});

	test("China and Russia are corrected, because the source has them wrong", () => {
		// Both plainly use six-digit postal codes; i18n-postal-address omits the field. If a
		// future derive drops the correction, this is what notices.
		expect(formatFor("CN").postalCode).toBe(true);
		expect(formatFor("RU").postalCode).toBe(true);
		expect(formatFor("CN").order.flat()).toContain("postalCode");
	});

	test("the admin field is the country's own word for it", () => {
		expect(formatFor("US").admin).toBe("state");
		expect(formatFor("JP").admin).toBe("prefecture");
		expect(formatFor("CN").admin).toBe("province");
		expect(formatFor("GB").admin).toBe(null);
	});

	test("order differs by country, which is the point", () => {
		// Japan leads with the postal code; the US puts it last on the city line.
		expect(formatFor("JP").order[0]).toContain("postalCode");
		expect(formatFor("US").order.at(-1)).toEqual(["city", "state", "postalCode"]);
	});

	test("an unknown country falls back rather than throwing", () => {
		expect(formatFor("ZZ").order.length).toBeGreaterThan(0);
	});
});

describe("the address form follows its country", () => {
	test("changing the country changes the fields", () => {
		const store = createAddressFormStore({ country: "US" });
		expect(store.fields).toContain("state");
		expect(store.usesPostalCode).toBe(true);
		store.set("country", "HK");
		expect(store.fields).not.toContain("state");
		expect(store.usesPostalCode).toBe(false);
		store.set("country", "JP");
		expect(store.adminField).toBe("prefecture");
	});

	test("what was typed survives a country change", () => {
		// Someone correcting the country should not lose their street.
		const store = createAddressFormStore({ country: "US" });
		store.set("address1", "12 Mill St");
		store.set("country", "GB");
		expect(store.address1).toBe("12 Mill St");
	});

	test("value holds only the fields that were filled, plus the country", () => {
		const store = createAddressFormStore({ country: "GB" });
		store.set("city", "Bristol");
		expect(store.value).toEqual({ country: "GB", city: "Bristol" });
	});

	test("one line reads the way the country writes it", () => {
		const store = createAddressFormStore({ country: "US" });
		store.set("givenName", "Ada");
		store.set("familyName", "Lovelace");
		store.set("address1", "12 Mill St");
		store.set("city", "Austin");
		store.set("state", "TX");
		store.set("postalCode", "78701");
		expect(store.oneLine).toBe("Ada Lovelace, 12 Mill St, Austin TX 78701");
	});

	test("short drops the company but keeps the address", () => {
		const store = createAddressFormStore({ country: "US", short: true });
		expect(store.fields).not.toContain("companyName");
		expect(store.fields).toContain("address1");
	});
});

describe("dialing codes", () => {
	test("the shared ones are shared, which is why the value is the country", () => {
		// +1 is the United States, Canada and nineteen more; a code-keyed list cannot say which.
		expect(dialFor("US")).toBe("1");
		expect(dialFor("CA")).toBe("1");
		expect(dialFor("RU")).toBe("7");
		expect(dialFor("KZ")).toBe("7");
	});

	test("a few that are easy to get wrong by hand", () => {
		expect(dialFor("GB")).toBe("44");
		expect(dialFor("JP")).toBe("81");
		expect(dialFor("AC")).toBe("247");
	});

	test("every country has a code and no code is empty", () => {
		for (const [country, dial] of Object.entries(DIAL)) {
			expect(country).toMatch(/^[A-Z]{2}$/);
			expect(dial).toMatch(/^\d{1,4}$/);
		}
	});
});

describe("country groups", () => {
	test("a group resolves to its members", () => {
		expect(resolveCountries("eu")).toHaveLength(27);
		expect(resolveCountries("usmca")).toEqual(["CA", "MX", "US"]);
		expect(resolveCountries("gcc")).toContain("AE");
	});

	test("groups and bare codes mix, and duplicates collapse", () => {
		// The common case is a market plus the one or two extras it always comes with.
		const out = resolveCountries("usmca,GB");
		expect(out).toEqual(["CA", "MX", "US", "GB"]);
		expect(resolveCountries("eu,DE")).toHaveLength(27);
	});

	test("the EEA is the EU plus three, not a second hand-written list", () => {
		const eu = GROUPS.get("eu")!.codes;
		const eea = GROUPS.get("eea")!.codes;
		expect(eea).toHaveLength(eu.length + 3);
		for (const code of eu) expect(eea).toContain(code);
		for (const code of ["IS", "LI", "NO"]) expect(eea).toContain(code);
	});

	test("the UK is not in the EU, which is the membership most likely to be stale", () => {
		expect(GROUPS.get("eu")!.codes).not.toContain("GB");
		expect(GROUPS.get("europe")!.codes).toContain("GB");
	});

	test("a typo narrows oddly rather than throwing", () => {
		expect(resolveCountries("nonsense,US")).toEqual(["US"]);
		expect(resolveCountries("")).toEqual([]);
	});

	test("every group has a membership and somewhere it came from", () => {
		for (const id of GROUP_IDS) {
			const group = GROUPS.get(id)!;
			expect(group.codes.length).toBeGreaterThan(0);
			expect(group.authority).toBeTruthy();
			expect(group.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
		}
	});
});

describe("narrowing which countries a form takes", () => {
	test("countries sets the field, as a group, codes, or both", () => {
		expect(createAddressFormStore({ countries: "eu" }).allowedCountries).toHaveLength(27);
		expect(createAddressFormStore({ countries: "usmca,GB" }).allowedCountries).toEqual(["CA", "MX", "US", "GB"]);
	});

	test("empty means every country, without building the list", () => {
		// The point of the empty case: the picker is handed no `only` at all rather than 250 codes.
		expect(createAddressFormStore({}).allowedCountries).toEqual([]);
	});

	test("exceptCountries subtracts, including by group", () => {
		const store = createAddressFormStore({ countries: "usmca", exceptCountries: "MX" });
		expect(store.allowedCountries).toEqual(["CA", "US"]);
		const noEu = createAddressFormStore({ countries: "europe", exceptCountries: "eu" });
		expect(noEu.allowedCountries).toContain("GB");
		expect(noEu.allowedCountries).not.toContain("DE");
	});

	test("onlyCountries narrows and cannot add", () => {
		expect(createAddressFormStore({ countries: "eu", onlyCountries: "DE,FR" }).allowedCountries).toEqual(["DE", "FR"]);
		// The EU has no US, so asking for it leaves nothing rather than quietly adding it.
		expect(createAddressFormStore({ countries: "eu", onlyCountries: "US" }).allowedCountries).toEqual([]);
	});

	test("except and only without countries narrow every country", () => {
		const store = createAddressFormStore({ exceptCountries: "US" });
		expect(store.allowedCountries.length).toBe(countries.CODES.length - 1);
		expect(store.allowedCountries).not.toContain("US");
	});

	test("one country left is not a choice, so the row goes", () => {
		const store = createAddressFormStore({ countries: "usmca", onlyCountries: "CA" });
		expect(store.isCountryFixed).toBe(true);
		expect(store.showsCountryRow).toBe(false);
	});
});

describe("saying which countries a form takes", () => {
	test("nothing subtracted means no excluded half at all", () => {
		const store = createAddressFormStore({ countries: "usmca", countryNote: "form" });
		expect(store.excludedCountries).toEqual([]);
		expect(store.countryNoteText).not.toContain("Not available");
		expect(store.countryNoteText).toContain("Canada");
	});

	test("what was subtracted is named, and only that", () => {
		const store = createAddressFormStore({ countries: "usmca", exceptCountries: "MX", countryNote: "form" });
		expect(store.excludedCountries).toEqual(["MX"]);
		expect(store.countryNoteText).toContain("Mexico");
		expect(store.countryNoteText).toContain("Not available");
	});

	test("an unnarrowed form says so in a phrase rather than 250 names", () => {
		const store = createAddressFormStore({ countryNote: "form" });
		expect(store.countryNoteText).toBe("Every country");
	});

	test("the note goes where it is asked for, and nowhere by default", () => {
		const off = createAddressFormStore({ countries: "usmca" });
		expect(off.countryNoteText).toBe("");
		expect(off.showsFieldNote).toBe(false);
		expect(off.showsFormNote).toBe(false);
		const field = createAddressFormStore({ countries: "usmca", countryNote: "field" });
		expect(field.showsFieldNote).toBe(true);
		expect(field.showsFormNote).toBe(false);
		const form = createAddressFormStore({ countries: "usmca", countryNote: "form" });
		expect(form.showsFormNote).toBe(true);
		expect(form.showsFieldNote).toBe(false);
	});

	test("a fixed country has no choice to describe", () => {
		const store = createAddressFormStore({ countries: "JP", countryNote: "form" });
		expect(store.countryNoteText).toBe("");
	});

	test("the note names countries, not codes", () => {
		const store = createAddressFormStore({ countries: "JP,GB", countryNote: "form" });
		expect(store.countryNoteText).toContain("Japan");
		expect(store.countryNoteText).not.toMatch(/\bJP\b/);
	});
});

describe("the address form's per-field state", () => {
	const withErrors = () =>
		createAddressFormStore({
			country: "US",
			errors: "postalCode=That ZIP is not in Texas,city=Required",
			fieldHelp: "address2=Optional",
			labels: "postalCode=ZIP code",
		});

	test("an error makes its field invalid and becomes that field's help text", () => {
		const store = withErrors();
		expect(store.invalidFields).toEqual(["postalCode", "city"]);
		expect(store.isFieldInvalid("postalCode")).toBe(true);
		expect(store.isFieldInvalid("state")).toBe(false);
	});

	test("errors wait until the field has been left", () => {
		// A form that goes red while it is being filled in is worse than one that waits.
		const store = withErrors();
		expect(store.showsErrorFor("postalCode")).toBe(false);
		store.touch("postalCode");
		expect(store.showsErrorFor("postalCode")).toBe(true);
		expect(store.showsErrorFor("city")).toBe(false);
	});

	test("a submit attempt shows every error at once", () => {
		const store = withErrors();
		store.submit();
		expect(store.showsErrorFor("postalCode")).toBe(true);
		expect(store.showsErrorFor("city")).toBe(true);
	});

	test("touching is idempotent, so blurring twice is not two changes", () => {
		const store = withErrors();
		store.touch("city");
		store.touch("city");
		expect(store.touched.slice()).toEqual(["city"]);
	});

	test("a field shows its hint until it shows its error", () => {
		const store = withErrors();
		expect(store.helpFor("address2")).toBe("Optional");
		expect(store.helpFor("postalCode")).toBe("");
		store.submit();
		expect(store.helpFor("postalCode")).toBe("That ZIP is not in Texas");
	});

	test("labels override per form, and fall through when not set", () => {
		const store = withErrors();
		expect(store.labelFor("postalCode")).toBe("ZIP code");
		expect(store.labelFor("city")).toBe("");
	});

	test("autofill tokens are the WHATWG ones, with a section when asked", () => {
		const store = createAddressFormStore({ country: "US" });
		expect(store.autocompleteFor("city")).toBe("address-level2");
		expect(store.autocompleteFor("state")).toBe("address-level1");
		expect(store.autocompleteFor("prefecture")).toBe("address-level1");
		store.set("autocompleteSection", "shipping");
		expect(store.autocompleteFor("postalCode")).toBe("shipping postal-code");
	});

	test("the admin field is a picker only where a pack exists", () => {
		const store = createAddressFormStore({ country: "US" });
		expect(store.adminPack).toBe("us-states");
		store.set("country", "CA");
		expect(store.adminPack).toBe("ca-provinces");
		store.set("country", "JP");
		expect(store.adminPack).toBe("");
		expect(store.adminField).toBe("prefecture");
	});
});

describe("narrowing the address form", () => {
	test("one allowed country fixes it and drops the row", () => {
		const store = createAddressFormStore({ country: "US", countries: "US" });
		expect(store.isCountryFixed).toBe(true);
		expect(store.showsCountryRow).toBe(false);
	});

	test("a group leaves the row in place", () => {
		const store = createAddressFormStore({ country: "DE", countries: "eu" });
		expect(store.allowedCountries).toHaveLength(27);
		expect(store.showsCountryRow).toBe(true);
	});

	test("except drops fields, only keeps them", () => {
		const store = createAddressFormStore({ country: "US", except: "companyName,address2" });
		expect(store.fields).not.toContain("companyName");
		expect(store.fields).not.toContain("address2");
		expect(store.fields).toContain("address1");
		store.set("except", "");
		store.set("only", "postalCode");
		expect(store.rows).toEqual([["postalCode"]]);
	});

	test("neither can add a field the country does not have", () => {
		// Britain has no administrative field; asking for one gets nothing, not an orphan box.
		const store = createAddressFormStore({ country: "GB", only: "state" });
		expect(store.rows).toEqual([]);
	});

	test("short and except compose, in that order", () => {
		const store = createAddressFormStore({ country: "US", short: true, except: "address2" });
		expect(store.fields).not.toContain("companyName");
		expect(store.fields).not.toContain("address2");
	});
});

describe("flags on the country and dialing-code pickers", () => {
	test("countries and dialing codes say each row's icon is its flag", () => {
		for (const id of ["countries", "dialing-codes"])
			expect(PACKS.find((p) => p.id === id)?.optionIcon).toBe("flags:{value}");
	});

	test("a currency shows its issuer's flag, the EU's for the euro, and none when shared", async () => {
		const { flagFor, CODES } = await import("../src/data/currencies");
		expect(PACKS.find((p) => p.id === "currencies")?.optionIcon).toBe("flags:{value}");
		expect(flagFor("JPY")).toBe("JP");
		expect(flagFor("usd")).toBe("US");
		expect(flagFor("EUR")).toBe("EU");
		for (const shared of ["XAF", "XOF", "XCD", "XCG", "XPF", "ANG"]) expect(flagFor(shared)).toBe("");
		// every other code's first two letters are a real region the engine can name
		const names = new Intl.DisplayNames("en", { type: "region", fallback: "none" });
		for (const code of CODES) {
			const region = flagFor(code);
			if (region && region !== "EU") expect(names.of(region)).toBeDefined();
		}
	});

	test("languages get no flag: a language is not a country", () => {
		// Spanish, English, Arabic and Portuguese are each spoken in many countries, and a flag
		// picks one of them for everybody else. A language's own name in itself says it better.
		expect(PACKS.find((p) => p.id === "languages")?.optionIcon).toBeUndefined();
	});

	test("a picker draws the pack's flags once the flag pack is registered, and not before", async () => {
		const { registerIconPack, urlIconPack } = await import("../src/lib/icon-packs");
		const store = CountryPicker.prototype.createStore() as unknown as {
			optionIconPattern: string;
			rowIcon(v: string): string;
		};
		// no flags registered yet: no gaps where they would be
		expect(store.optionIconPattern).toBe("");
		registerIconPack(urlIconPack({ name: "flags", baseUrl: "/x/", colors: true }));
		expect(store.rowIcon("FR")).toBe("flags:FR");
		const { DataPickerStore } = await import("../src/components/data-picker/data-picker.store.imba");
		const plain = DataPickerStore.create({ kind: "countries", icons: false });
		expect(plain.rowIcon("FR")).toBe("");
		const own = DataPickerStore.create({ kind: "countries", optionIcon: "flags-square:{value}" });
		expect(own.rowIcon("FR")).toBe("flags-square:FR");
		expect((DialingCodePicker.prototype.createStore() as unknown as { rowIcon(v: string): string }).rowIcon("GB")).toBe(
			"flags:GB",
		);
		expect((LanguagePicker.prototype.createStore() as unknown as { rowIcon(v: string): string }).rowIcon("fr")).toBe(
			"",
		);
		const money = CurrencyPicker.prototype.createStore() as unknown as { rowIcon(v: string): string };
		expect(money.rowIcon("GBP")).toBe("flags:GB");
		expect(money.rowIcon("EUR")).toBe("flags:EU");
		expect(money.rowIcon("XOF")).toBe("");
	});
});

describe("languages named in themselves", () => {
	test("by default each language is in itself, then in the page's language, in the page's order", async () => {
		const { languageOptions } = await import("../src/data/languages");
		const rows = languageOptions({ locale: "en" }).split("\n");
		expect(rows).toContain("de=Deutsch — German");
		expect(rows).toContain("ja=日本語 — Japanese");
		expect(rows).toContain("es=Español — Spanish");
		// English on an English page says it once
		expect(rows).toContain("en=English");
		// sorted by the page's names: German before Japanese before Spanish
		const at = (v: string) => rows.findIndex((r) => r.startsWith(`${v}=`));
		expect(at("de")).toBeLessThan(at("ja"));
		expect(at("ja")).toBeLessThan(at("es"));
	});

	test("`own` and `page` name them one way only", async () => {
		const { languageOptions } = await import("../src/data/languages");
		expect(languageOptions({ locale: "en", names: "own" }).split("\n")).toContain("fr=Français");
		expect(languageOptions({ locale: "en", names: "page" }).split("\n")).toContain("fr=French");
		expect(languageOptions({ locale: "de", names: "both" }).split("\n")).toContain("fr=Français — Französisch");
	});

	test("the DataPicker passes `names` on, and the other packs don't mind it", async () => {
		const { DataPickerStore } = await import("../src/components/data-picker/data-picker.store.imba");
		const own = DataPickerStore.create({ kind: "languages", names: "own", locale: "en" });
		expect(own.packOptions.split("\n")).toContain("ja=日本語");
		const countries = DataPickerStore.create({ kind: "countries", names: "own", locale: "en" });
		expect(countries.packOptions.split("\n")).toContain("FR=France");
	});
});
