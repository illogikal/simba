/**
 * The docs site's text, through i18n-js. Every word the site shows, except code, comes from a
 * locale file; locales/en.ts holds all of them, keyed by where they appear.
 *
 *   t("docPage.copyLink")                       → "Copy link"
 *   t("variables.more", { count: 12 })    → "Show more (12 left)"
 *   t("parse.unknown", { name: "color" }) → 'Unknown value "color" is ignored'
 *   plural texts are { one, other } and pick by `count`
 *
 * English is in the app's own bundle, because it is the fallback for every missing key. The
 * other languages are a chunk each, fetched when the visitor's language needs them (main.imba
 * awaits that before mounting, so there is no flash of English), so a visitor downloads one
 * language, not five.
 *
 * To add a language:
 *   1. copy locales/en.ts to locales/<code>.ts and translate the strings, keeping the keys and
 *      the %{…} placeholders; type it `Messages` so TypeScript flags a missing or extra key
 *   2. add it to LOCALES below: `de: { name: "Deutsch", load: () => import("./locales/de") }`
 * The language picker in the header appears as soon as there is more than one language, and
 * test/i18n.test.ts checks every locale has exactly English's keys and placeholders.
 */
import { I18n, type TranslateOptions } from "i18n-js";
import { setStrings } from "simba";
import { applyLanguage } from "simba/theme";
import en from "./locales/en";

/** A locale file: the same keys as English, every value a string. */
export type Messages = { [K in keyof typeof en]: (typeof en)[K] extends string ? string : DeepStrings<(typeof en)[K]> };
type DeepStrings<T> = { [K in keyof T]: T[K] extends string ? string : DeepStrings<T[K]> };

export interface Locale {
	/** the language's own name, shown in the picker: "English", "Deutsch" */
	name: string;
	/** English is in the bundle; the rest are fetched on demand */
	load?: () => Promise<{ default: Messages }>;
}

/** Every language the site has. English is complete and the fallback for any missing key. */
export const LOCALES: Record<string, Locale> = {
	en: { name: "English" },
	de: { name: "Deutsch", load: () => import("./locales/de") },
	es: { name: "Español", load: () => import("./locales/es") },
	ja: { name: "日本語", load: () => import("./locales/ja") },
	zh: { name: "中文", load: () => import("./locales/zh") },
};

export const DEFAULT_LOCALE = "en";
const STORAGE_KEY = "docs-docs-locale";

export const i18n = new I18n({ en });
i18n.defaultLocale = DEFAULT_LOCALE;
i18n.enableFallback = true;

/** The text for `key` in the current language. */
export function t(key: string, options?: TranslateOptions): string {
	return i18n.t(key, options);
}

/**
 * The text for `key` in another language than the page's: the one a demo is set in (the
 * Typography page's `lang`). A regional code falls back to its language (de-AT → de); a
 * language the docs don't have, or one not fetched yet (`loadLocale`), gives the page's own.
 */
export function tIn(code: string, key: string, options?: TranslateOptions): string {
	const base = code.split("-")[0] ?? "";
	const locale = LOCALES[code] ? code : LOCALES[base] ? base : "";
	if (!locale || !(locale === DEFAULT_LOCALE || i18n.translations[locale])) return t(key, options);
	return i18n.t(key, { ...options, locale });
}

/** Whether `tIn` can already answer in this language, or has to wait for `loadLocale`. */
export function hasLocale(code: string): boolean {
	const base = code.split("-")[0] ?? "";
	const locale = LOCALES[code] ? code : LOCALES[base] ? base : "";
	return !locale || locale === DEFAULT_LOCALE || !!i18n.translations[locale];
}

/**
 * Fetches a language's words if they aren't there yet. Resolves false for a language we don't
 * have, or one whose chunk can't be fetched — the caller stays on the language it has.
 */
export async function loadLocale(code: string): Promise<boolean> {
	const locale = LOCALES[code];
	if (!locale) return false;
	if (code === DEFAULT_LOCALE || i18n.translations[code]) return true;
	try {
		i18n.store({ [code]: (await locale.load?.())?.default });
		return true;
	} catch {
		return false;
	}
}

/** Switches the language (remembered for the next visit). Unknown codes are ignored. */
export async function setLocale(code: string): Promise<boolean> {
	if (!(await loadLocale(code))) return false;
	i18n.locale = code;
	try {
		globalThis.localStorage?.setItem(STORAGE_KEY, code);
	} catch {} // storage blocked: the choice lasts for this visit only
	applyLanguage(code);
	setLibraryStrings();
	return true;
}

/** The words simba's components use by default (a ProgressCircle's label, "Save pending"), in this language. */
function setLibraryStrings(): void {
	setStrings({
		loading: i18n.t("library.loading"),
		pending: i18n.t("library.pending"),
		selected: i18n.t("library.selected"),
		ago: i18n.t("library.ago"),
		close: i18n.t("library.close"),
		clear: i18n.t("library.clear"),
		rejected: i18n.t("library.rejected"),
		today: i18n.t("library.today"),
		goToSelection: i18n.t("library.goToSelection"),
		previousMonth: i18n.t("library.previousMonth"),
		nextMonth: i18n.t("library.nextMonth"),
		previousYear: i18n.t("library.previousYear"),
		nextYear: i18n.t("library.nextYear"),
		skip: i18n.t("library.skip"),
	});
}

/** The saved choice, else the browser's first language we have (exact, then by base: de-AT → de), else English. */
export function initialLocale(): string {
	let saved: string | null = null;
	try {
		saved = globalThis.localStorage?.getItem(STORAGE_KEY) ?? null;
	} catch {}
	if (saved && LOCALES[saved]) return saved;
	for (const wanted of globalThis.navigator?.languages ?? []) {
		if (LOCALES[wanted]) return wanted;
		const base = wanted.split("-")[0]!;
		if (LOCALES[base]) return base;
	}
	return DEFAULT_LOCALE;
}

/** The language this visitor should see, ready to use. main.imba awaits this before mounting. */
export async function startLocale(): Promise<void> {
	const code = initialLocale();
	if (code !== DEFAULT_LOCALE && !(await loadLocale(code))) return; // keep English
	i18n.locale = code;
	applyLanguage(code);
	setLibraryStrings();
}
