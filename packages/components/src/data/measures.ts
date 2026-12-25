/**
 * Units of measure, and the factors between them.
 *
 * The *names* are free: `Intl.supportedValuesOf("unit")` lists the 45 units the browser will
 * format, and `Intl.NumberFormat` with `style: "unit"` names each one in any language — "5
 * Kilometer" in German without a word shipped. What `Intl` will not do is convert, so the factors
 * are here, and they are the only part of this file that is data.
 *
 * Each factor is how many of the base unit one of this unit makes: a kilometre is 1000 metres, so
 * `km` is 1000 and the base is `m`. Temperature is the exception and is not a factor at all —
 * Celsius to Fahrenheit has an offset in it — so it has its own function.
 *
 * SI definitions do not move. The inch has been exactly 25.4 mm since 1959.
 */
import { type DataSource, type Entry, type PackOptions, toOptions } from "./pack";

export const source: DataSource = {
	authority: "SI, and the international yard and pound agreement (1959)",
	url: "https://www.bipm.org/en/measurement-units",
	version: "",
	retrieved: "2026-12-25",
	cadence: "never",
	checkedBy: "intl-unit",
	note: "Names come from Intl; only the conversion factors are shipped.",
};

/**
 * Units `Intl` does not sanction, and so will not name in any language.
 *
 * `Intl.supportedValuesOf("unit")` is a list of 45, and it is shorter than you would guess —
 * `milligram` is not on it, though `microgram` is not either and `gram` and `kilogram` both are.
 * There is no reasoning to recover here; the list is what the specification settled on. A unit in
 * this set falls back to its English name everywhere, which is a visible wart in a German page and
 * is the reason this constant is exported rather than hidden: a test asserts the set is exactly
 * this, so adding an unlocalisable unit is a decision someone has to make on purpose.
 */
export const UNLOCALISED: readonly string[] = ["milligram"];

export type Measure = { readonly unit: string; readonly base: string; readonly factor: number };

/**
 * Every unit `Intl` sanctions that converts, with how many of the base one of it makes.
 *
 * Grouped by base, and a base is chosen for arithmetic rather than for elegance: digital sizes are
 * all in **bits**, so a byte is 8 and a terabyte is 8e12, which keeps `byte → bit` honest instead
 * of needing two scales. Months and years are in seconds at their *average* length (a Gregorian
 * year is 365.2425 days); they are there so a duration converts, not so a calendar does — for
 * calendar arithmetic use a date library, because "one month later" is not a fixed number of
 * seconds.
 */
export const MEASURES: readonly Measure[] = [
	{ unit: "millimeter", base: "meter", factor: 0.001 },
	{ unit: "centimeter", base: "meter", factor: 0.01 },
	{ unit: "meter", base: "meter", factor: 1 },
	{ unit: "kilometer", base: "meter", factor: 1000 },
	{ unit: "inch", base: "meter", factor: 0.0254 },
	{ unit: "foot", base: "meter", factor: 0.3048 },
	{ unit: "yard", base: "meter", factor: 0.9144 },
	{ unit: "mile", base: "meter", factor: 1609.344 },
	{ unit: "mile-scandinavian", base: "meter", factor: 10000 },
	{ unit: "acre", base: "square-meter", factor: 4046.8564224 },
	{ unit: "hectare", base: "square-meter", factor: 10000 },
	{ unit: "milligram", base: "gram", factor: 0.001 },
	{ unit: "gram", base: "gram", factor: 1 },
	{ unit: "kilogram", base: "gram", factor: 1000 },
	{ unit: "ounce", base: "gram", factor: 28.349523125 },
	{ unit: "pound", base: "gram", factor: 453.59237 },
	{ unit: "stone", base: "gram", factor: 6350.29318 },
	{ unit: "milliliter", base: "liter", factor: 0.001 },
	{ unit: "liter", base: "liter", factor: 1 },
	{ unit: "gallon", base: "liter", factor: 3.785411784 },
	{ unit: "fluid-ounce", base: "liter", factor: 0.0295735295625 },
	{ unit: "nanosecond", base: "second", factor: 1e-9 },
	{ unit: "microsecond", base: "second", factor: 1e-6 },
	{ unit: "millisecond", base: "second", factor: 0.001 },
	{ unit: "second", base: "second", factor: 1 },
	{ unit: "minute", base: "second", factor: 60 },
	{ unit: "hour", base: "second", factor: 3600 },
	{ unit: "day", base: "second", factor: 86400 },
	{ unit: "week", base: "second", factor: 604800 },
	{ unit: "month", base: "second", factor: 2629746 },
	{ unit: "year", base: "second", factor: 31556952 },
	{ unit: "bit", base: "bit", factor: 1 },
	{ unit: "kilobit", base: "bit", factor: 1000 },
	{ unit: "megabit", base: "bit", factor: 1000000 },
	{ unit: "gigabit", base: "bit", factor: 1000000000 },
	{ unit: "terabit", base: "bit", factor: 1000000000000 },
	{ unit: "byte", base: "bit", factor: 8 },
	{ unit: "kilobyte", base: "bit", factor: 8000 },
	{ unit: "megabyte", base: "bit", factor: 8000000 },
	{ unit: "gigabyte", base: "bit", factor: 8000000000 },
	{ unit: "terabyte", base: "bit", factor: 8000000000000 },
	{ unit: "petabyte", base: "bit", factor: 8000000000000000.0 },
];

/**
 * The four sanctioned units that have no factor, and why.
 *
 * `celsius` and `fahrenheit` have an offset between them, so a single multiplier cannot express
 * the conversion — they have their own functions below. `degree` and `percent` have nothing to
 * convert *to*: they are already ratios. They appear in the options list and are refused by
 * `convert`, which is the honest behaviour.
 */
export const UNCONVERTIBLE: readonly string[] = ["celsius", "fahrenheit", "degree", "percent"];

const SECTION: Record<string, string> = {
	meter: "Length",
	"square-meter": "Area",
	gram: "Mass",
	liter: "Volume",
	second: "Duration",
	bit: "Digital",
};

/** Sections for the four that have no base. */
const LOOSE_SECTION: Record<string, string> = {
	celsius: "Temperature",
	fahrenheit: "Temperature",
	degree: "Angle",
	percent: "Proportion",
};

/** How many `to` one `from` makes. Throws on units that do not share a base. */
export function convert(value: number, from: string, to: string): number {
	const a = MEASURES.find((m) => m.unit === from);
	const b = MEASURES.find((m) => m.unit === to);
	if (!a || !b) throw new Error(`convert: unknown unit ${!a ? from : to}`);
	if (a.base !== b.base) throw new Error(`convert: ${from} and ${to} do not measure the same thing`);
	return (value * a.factor) / b.factor;
}

/** Celsius and Fahrenheit have an offset between them, so they are not factors. */
export const celsiusToFahrenheit = (c: number): number => c * 1.8 + 32;
export const fahrenheitToCelsius = (f: number): number => (f - 32) / 1.8;

/** The unit named the way the locale names it: "kilometer" becomes "Kilometer" in German. */
export function unitName(unit: string, locale?: string): string {
	try {
		const parts = new Intl.NumberFormat(locale, { style: "unit", unit, unitDisplay: "long" }).formatToParts(1);
		return parts.find((p) => p.type === "unit")?.value ?? unit;
	} catch {
		// a unit Intl does not sanction — it formats none of them rather than some
		return unit;
	}
}

export function entries(locale?: string): Entry[] {
	const converting = MEASURES.map((m) => ({
		value: m.unit,
		label: unitName(m.unit, locale),
		section: SECTION[m.base] ?? "Other",
	}));
	const loose = UNCONVERTIBLE.map((unit) => ({
		value: unit,
		label: unitName(unit, locale),
		section: LOOSE_SECTION[unit] ?? "Other",
	}));
	return [...converting, ...loose];
}

export function measureOptions(o: PackOptions = {}): string {
	return toOptions(entries(o.locale), o);
}
