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
import { setStrings, stringsIn } from "simba";
import { applyLanguage } from "simba/theme";
// @ts-expect-error Imba module
import { app } from "../app.store.imba";
import en from "./locales/en";
import { asMessages } from "./overrides";
import { note } from "./seen";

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
/**
 * Where the language used to be saved on its own. The store keeps it now, under its own slice —
 * this is read once so a visitor who already chose a language does not lose it, and never written.
 */
const LEGACY_STORAGE_KEY = "docs-docs-locale";

export const i18n = new I18n({ en });
i18n.defaultLocale = DEFAULT_LOCALE;
i18n.enableFallback = true;

/**
 * The text for `key` in the current language.
 *
 * It reads the store before asking i18n-js, and **that read is the whole mechanism**: a render
 * calling `t` thereby depends on the language and on this key's edit, so a `reactive` tag redraws
 * when either changes. Every call site keeps working unchanged; none of them had to learn about a
 * store. The words themselves stay with i18n-js, which does the plurals, the `%{…}` and the
 * fallback — an edit is pushed into it too (see `editText`), so this can simply delegate.
 */
export function t(key: string, options?: TranslateOptions): string {
	app.i18n.textFor(key); // the dependency: this language, and this key's edit
	// Which page showed which string, so the text studio can open on the sixty keys this page
	// used rather than all 3,986. The build replaces this with a literal, so production drops it.
	if (process.env.NODE_ENV === "development") note(key, app.route.path, options?.defaultValue !== undefined);
	return i18n.t(key, options);
}

/**
 * Replaces one string in one language, as an editor on the page does.
 *
 * It goes to both places on purpose. The store is the authority — it persists, it carries when
 * the edit was made and a hash of the text it was made against, and it is what gets written back
 * into `locales/*.ts`. i18n-js is given the same string so that reading it keeps every one of its
 * conveniences: a `%{name}` still interpolates, a plural still picks.
 */
export function editText(locale: string, key: string, value: string): void {
	// What it said before the first edit, kept so the edit can be taken back without re-fetching
	// the language: `i18n.store` merges, so once an edit is in there the shipped word is gone from
	// i18n-js and there is nothing left to restore from.
	const at = `${locale}\u0000${key}`;
	if (!shipped.has(at)) shipped.set(at, i18n.t(key, { locale, defaultValue: "" }));
	app.i18n.edit(locale, key, value, sourceOf(key));
	i18n.store({ [locale]: asMessages([{ locale, key, value, source: "", createdAt: 0, updatedAt: 0 }]) });
}

/** What each edited key said before its first edit this session, by locale and key. */
const shipped = new Map<string, string>();

/**
 * Takes an edit back: out of the store, and out of i18n-js so the page shows the shipped word
 * again rather than the edit it no longer has.
 *
 * The second half is the part that is easy to leave out. `app.i18n.forget` removes the record, but
 * `i18n.store` merged the edit into i18n-js's own messages, so without putting the original back
 * the page would go on showing an edit that nothing remembers making.
 *
 * An edit made in an earlier visit has no remembered original — the store persists, this map does
 * not — so for that case the language's own chunk is fetched again, which restores every shipped
 * word in one go. English is the bundled module rather than a chunk, and is restored from it.
 */
export async function forgetText(locale: string, key: string): Promise<void> {
	app.i18n.forget(locale, key);
	const at = `${locale}\u0000${key}`;
	const was = shipped.get(at);
	if (was !== undefined) {
		shipped.delete(at);
		i18n.store({ [locale]: asMessages([{ locale, key, value: was, source: "", createdAt: 0, updatedAt: 0 }]) });
		return;
	}
	const fresh = locale === DEFAULT_LOCALE ? en : (await LOCALES[locale]?.load?.())?.default;
	if (fresh) i18n.store({ [locale]: fresh });
	// and the edits that are still standing go back on top of it
	for (const made of app.i18n.forLocale(locale)) {
		i18n.store({ [locale]: asMessages([made]) });
	}
}

/** What a key says in English, which is the text an edit is measured against. */
export function sourceOf(key: string): string {
	return i18n.t(key, { locale: DEFAULT_LOCALE, defaultValue: "" });
}

/**
 * The edits for a language whose English has changed since they were written.
 *
 * Nothing for English itself. An edit to the source text *is* the source text, so the moment it is
 * made `sourceOf` answers with the edit and its own hash no longer matches — which would report
 * every English edit as stale against itself the instant it was typed.
 */
export function staleEdits(locale: string) {
	if (locale === DEFAULT_LOCALE) return [];
	return app.i18n.staleIn(locale, sourceOf);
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
		// A plain async function, then a synchronous action: MST actions cannot await, and a
		// `flow` would only be sugar for this. It needs no `imba.commit` either — the write
		// is what redraws anything reading the language.
		app.i18n.arrived(code);
		return true;
	} catch {
		return false;
	}
}

/** Switches the language (remembered for the next visit). Unknown codes are ignored. */
export async function setLocale(code: string): Promise<boolean> {
	if (!(await loadLocale(code))) return false;
	i18n.locale = code;
	// The store saves this, in its own slice: there is no `setItem` here any more. One fact, one
	// place — it used to be written both here and, now, by the slice.
	app.i18n.wentTo(code);
	applyLanguage(code);
	setLibraryStrings();
	return true;
}

/** The words simba's components use by default (a ProgressCircle's label, "Save pending"), in this language: simba's own translations. */
function setLibraryStrings(): void {
	setStrings(stringsIn(i18n.locale));
}

/** The saved choice, else the browser's first language we have (exact, then by base: de-AT → de), else English. */
export function initialLocale(): string {
	// What the store restored from its own slice, which is where the choice lives now.
	const kept = app.i18n.locale;
	if (kept && kept !== DEFAULT_LOCALE && LOCALES[kept]) return kept;
	let saved: string | null = null;
	try {
		saved = globalThis.localStorage?.getItem(LEGACY_STORAGE_KEY) ?? null;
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
	app.i18n.wentTo(code);
	applyLanguage(code);
	setLibraryStrings();
}
