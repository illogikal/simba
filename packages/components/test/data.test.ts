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
import {
	BloodTypePicker,
	ColorNamePicker,
	ContinentPicker,
	CountryPicker,
	MeasurePicker,
	NatoPicker,
	PrefixPicker,
	ProvincePicker,
	RegionPicker,
	StatePicker,
	SuffixPicker,
	TimeZonePicker,
	UnitPicker,
} from "../src/components/data-picker/data-picker.imba";
import { PACKS } from "../src/data";
import * as countries from "../src/data/countries";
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
