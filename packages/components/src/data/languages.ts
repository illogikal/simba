/**
 * Languages, by ISO 639-1 two-letter code.
 *
 * Derived the same way the country list was: every two-letter combination was asked of
 * `Intl.DisplayNames` with `fallback: "none"`, and the 190 that answered are the ones kept. That is
 * ISO 639-1's set, give or take whatever CLDR has added, which is the point — the list matches
 * what the engine can actually name rather than what a specification says it should.
 *
 * The codes ship because `Intl.supportedValuesOf("language")` **throws**: language, region and
 * script are the three it refuses to enumerate. The names do not ship, and that is the part worth
 * having — pass a locale and you get endonyms, the name of a language *in that language*:
 * `nameIn("language", "fr", "fr")` is "français", and `("ja", "ja")` is 日本語. A language picker
 * showing each language in its own script is the one people can actually use, and it costs nothing.
 */
import { type DataSource, type Entry, type NameStyle, nameIn, type PackOptions, toOptions } from "./pack";

export const source: DataSource = {
	authority: "ISO 639-1, as the engine's CLDR knows it",
	url: "https://www.loc.gov/standards/iso639-2/php/code_list.php",
	version: "",
	retrieved: "2026-12-25",
	cadence: "years",
	checkedBy: "intl-language",
	note: "Codes derived by probing CLDR; names come from the engine.",
};

export const CODES: readonly string[] = [
	"aa",
	"ab",
	"ae",
	"af",
	"ak",
	"am",
	"an",
	"ar",
	"as",
	"av",
	"ay",
	"az",
	"ba",
	"be",
	"bg",
	"bh",
	"bi",
	"bm",
	"bn",
	"bo",
	"br",
	"bs",
	"ca",
	"ce",
	"ch",
	"co",
	"cr",
	"cs",
	"cu",
	"cv",
	"cy",
	"da",
	"de",
	"dv",
	"dz",
	"ee",
	"el",
	"en",
	"eo",
	"es",
	"et",
	"eu",
	"fa",
	"ff",
	"fi",
	"fj",
	"fo",
	"fr",
	"fy",
	"ga",
	"gd",
	"gl",
	"gn",
	"gu",
	"gv",
	"ha",
	"he",
	"hi",
	"ho",
	"hr",
	"ht",
	"hu",
	"hy",
	"hz",
	"ia",
	"id",
	"ie",
	"ig",
	"ii",
	"ik",
	"in",
	"io",
	"is",
	"it",
	"iu",
	"iw",
	"ja",
	"ji",
	"jv",
	"jw",
	"ka",
	"kg",
	"ki",
	"kj",
	"kk",
	"kl",
	"km",
	"kn",
	"ko",
	"kr",
	"ks",
	"ku",
	"kv",
	"kw",
	"ky",
	"la",
	"lb",
	"lg",
	"li",
	"ln",
	"lo",
	"lt",
	"lu",
	"lv",
	"mg",
	"mh",
	"mi",
	"mk",
	"ml",
	"mn",
	"mo",
	"mr",
	"ms",
	"mt",
	"my",
	"na",
	"nb",
	"nd",
	"ne",
	"ng",
	"nl",
	"nn",
	"no",
	"nr",
	"nv",
	"ny",
	"oc",
	"oj",
	"om",
	"or",
	"os",
	"pa",
	"pi",
	"pl",
	"ps",
	"pt",
	"qu",
	"rm",
	"rn",
	"ro",
	"ru",
	"rw",
	"sa",
	"sc",
	"sd",
	"se",
	"sg",
	"sh",
	"si",
	"sk",
	"sl",
	"sm",
	"sn",
	"so",
	"sq",
	"sr",
	"ss",
	"st",
	"su",
	"sv",
	"sw",
	"ta",
	"te",
	"tg",
	"th",
	"ti",
	"tk",
	"tl",
	"tn",
	"to",
	"tr",
	"ts",
	"tt",
	"tw",
	"ty",
	"ug",
	"uk",
	"ur",
	"uz",
	"ve",
	"vi",
	"vo",
	"wa",
	"wo",
	"xh",
	"yi",
	"yo",
	"za",
	"zh",
	"zu",
];

export function entries(locale?: string): Entry[] {
	return CODES.map((value) => ({ value, label: nameIn("language", value, locale) }));
}

/**
 * A language's name in itself, as a list starts it: CLDR writes "español" and "français" in lower
 * case because that is how they sit in a sentence, and a menu row starts with a capital
 * ("Español"), in the language's own rules for it. Scripts without case are unchanged.
 */
export function ownName(code: string): string {
	const name = nameIn("language", code, code);
	return name.charAt(0).toLocaleUpperCase(code) + name.slice(1);
}

/** Each language named in itself: Français, 日本語, Deutsch. */
export function endonyms(): Entry[] {
	return CODES.map((value) => ({ value, label: ownName(value) }));
}

/**
 * The languages pack's default is `both`. A reader who can't read the page's language still finds
 * their own (日本語 is 日本語 on an English page), and one who can still finds it where they
 * expect, because every style sorts by the page's name: the list doesn't jump about between styles.
 */
export const DEFAULT_NAMES: NameStyle = "both";

export function namedEntries(names: NameStyle = DEFAULT_NAMES, locale?: string): Entry[] {
	return CODES.map((value) => {
		const page = nameIn("language", value, locale);
		if (names === "page") return { value, label: page };
		const own = ownName(value);
		// "English — English" says nothing twice; the same name once is enough
		const label =
			names === "own" || own.toLocaleLowerCase(value) === page.toLocaleLowerCase(locale) ? own : `${own} — ${page}`;
		return { value, label, sortKey: page };
	});
}

export function languageOptions(o: PackOptions = {}): string {
	return toOptions(namedEntries(o.names ?? DEFAULT_NAMES, o.locale), o);
}
