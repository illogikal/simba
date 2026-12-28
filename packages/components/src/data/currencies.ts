/**
 * Circulating currencies, by ISO 4217 code.
 *
 * This one ships a list, and the reason is worth recording because the obvious approach fails.
 * `Intl.supportedValuesOf("currency")` returns 307 codes, and most of the extras are dead: the
 * euro's predecessors (`DEM`, `FRF`, `ITL`), metals (`XAU` gold, `XAG` silver), fund and clearing
 * codes (`XDR`, `BOV`, `CHE`, `USN`), and a testing code (`XTS`). None of those belong in a form
 * asking someone what currency to bill them in.
 *
 * CLDR marks *some* retirements with a year range in the name — "Afghan Afghani (1927–2002)" —
 * which is a usable signal but an incomplete one: `ADP`, the Andorran peseta, has been dead since
 * 2002 and carries no range at all. Filtering on it leaves 251 codes, still full of euro
 * predecessors. So the set is written out here rather than derived.
 *
 * It is an inclusion list rather than an exclusion list on purpose. An exclusion list grows
 * forever and nobody can read it and say whether it is right; this one can be audited by eye.
 * Metals, fund codes and clearing codes are left out; `XAF`, `XCD`, `XOF`, `XPF` and `XCG` are in,
 * because despite the X prefix they are money that people are paid in.
 *
 * Names come from the engine, so a currency reads in the page's language: `JPY` is "Japanese Yen"
 * in English and 日本円 in Japanese, with nothing translated here.
 */
import { type DataSource, type Entry, nameIn, type PackOptions, toOptions } from "./pack";

export const source: DataSource = {
	authority: "ISO 4217, circulating currencies only",
	url: "https://www.iso.org/iso-4217-currency-codes.html",
	version: "",
	retrieved: "2026-12-25",
	cadence: "years",
	checkedBy: "intl-currency",
	note: "Written out rather than derived: the engine's list includes dead currencies, metals and fund codes.",
};

/** ISO 4217 codes for money in circulation. */
export const CODES: readonly string[] = [
	"AED",
	"AFN",
	"ALL",
	"AMD",
	"ANG",
	"AOA",
	"ARS",
	"AUD",
	"AWG",
	"AZN",
	"BAM",
	"BBD",
	"BDT",
	"BGN",
	"BHD",
	"BIF",
	"BMD",
	"BND",
	"BOB",
	"BRL",
	"BSD",
	"BTN",
	"BWP",
	"BYN",
	"BZD",
	"CAD",
	"CDF",
	"CHF",
	"CLP",
	"CNY",
	"COP",
	"CRC",
	"CUP",
	"CVE",
	"CZK",
	"DJF",
	"DKK",
	"DOP",
	"DZD",
	"EGP",
	"ERN",
	"ETB",
	"EUR",
	"FJD",
	"FKP",
	"GBP",
	"GEL",
	"GHS",
	"GIP",
	"GMD",
	"GNF",
	"GTQ",
	"GYD",
	"HKD",
	"HNL",
	"HTG",
	"HUF",
	"IDR",
	"ILS",
	"INR",
	"IQD",
	"IRR",
	"ISK",
	"JMD",
	"JOD",
	"JPY",
	"KES",
	"KGS",
	"KHR",
	"KMF",
	"KPW",
	"KRW",
	"KWD",
	"KYD",
	"KZT",
	"LAK",
	"LBP",
	"LKR",
	"LRD",
	"LSL",
	"LYD",
	"MAD",
	"MDL",
	"MGA",
	"MKD",
	"MMK",
	"MNT",
	"MOP",
	"MRU",
	"MUR",
	"MVR",
	"MWK",
	"MXN",
	"MYR",
	"MZN",
	"NAD",
	"NGN",
	"NIO",
	"NOK",
	"NPR",
	"NZD",
	"OMR",
	"PAB",
	"PEN",
	"PGK",
	"PHP",
	"PKR",
	"PLN",
	"PYG",
	"QAR",
	"RON",
	"RSD",
	"RUB",
	"RWF",
	"SAR",
	"SBD",
	"SCR",
	"SDG",
	"SEK",
	"SGD",
	"SHP",
	"SLE",
	"SOS",
	"SRD",
	"SSP",
	"STN",
	"SVC",
	"SYP",
	"SZL",
	"THB",
	"TJS",
	"TMT",
	"TND",
	"TOP",
	"TRY",
	"TTD",
	"TWD",
	"TZS",
	"UAH",
	"UGX",
	"USD",
	"UYU",
	"UZS",
	"VES",
	"VND",
	"VUV",
	"WST",
	"XAF",
	"XCD",
	"XCG",
	"XOF",
	"XPF",
	"YER",
	"ZAR",
	"ZMW",
	"ZWG",
];

export function entries(locale?: string): Entry[] {
	// `nameIn` falls back to the code, so an engine that has not heard of one still shows something
	return CODES.map((value) => ({ value, label: nameIn("currency", value, locale) }));
}

export function currencyOptions(o: PackOptions = {}): string {
	return toOptions(entries(o.locale), o);
}

/**
 * The flag a currency's row shows: the country that issues it, which ISO 4217 puts in the code's
 * first two letters (`JPY` → `JP`), and the EU's for the euro. `""` for money that several
 * countries share with none of them its issuer — the CFA francs (`XAF`, `XOF`), the East
 * Caribbean dollar (`XCD`), the Caribbean guilder (`XCG`), the CFP franc (`XPF`) — and for the
 * Netherlands Antillean guilder (`ANG`), whose country no longer exists: one flag would say the
 * money belonged to one of them, the same reason a language gets no flag.
 */
const NO_FLAG = new Set(["ANG", "XAF", "XCD", "XCG", "XOF", "XPF"]);

export function flagFor(code: string): string {
	const c = code.toUpperCase();
	if (NO_FLAG.has(c)) return "";
	if (c === "EUR") return "EU";
	return c.slice(0, 2);
}
