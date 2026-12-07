/**
 * The docs site's text, through i18n-js. Every word the site shows, except code, comes from a
 * locale file; locales/en.ts holds all of them, keyed by where they appear.
 *
 *   t("docPage.copyLink")                       → "Copy link"
 *   t("variables.more", { count: 12 })    → "Show more (12 left)"
 *   t("parse.unknown", { name: "colour" }) → 'Unknown value "colour" is ignored'
 *   plural texts are { one, other } and pick by `count`
 *
 * To add a language:
 *   1. copy locales/en.ts to locales/<code>.ts and translate the strings, keeping the keys and
 *      the %{…} placeholders; type it `Messages` so TypeScript flags a missing or extra key
 *   2. add it to LOCALES below: `de: { name: "Deutsch", messages: de }`
 * The language picker in the header appears as soon as there is more than one language, and
 * test/i18n.test.ts checks every locale has exactly English's keys and placeholders.
 */
import { I18n, type TranslateOptions } from "i18n-js";
import de from "./locales/de";
import en from "./locales/en";
import es from "./locales/es";
import ja from "./locales/ja";
import zh from "./locales/zh";

/** A locale file: the same keys as English, every value a string. */
export type Messages = { [K in keyof typeof en]: (typeof en)[K] extends string ? string : DeepStrings<(typeof en)[K]> };
type DeepStrings<T> = { [K in keyof T]: T[K] extends string ? string : DeepStrings<T[K]> };

export interface Locale {
	/** the language's own name, shown in the picker: "English", "Deutsch" */
	name: string;
	messages: Messages;
	/** true for a language written in Chinese/Japanese/Korean script, so the CJK font stack applies */
	cjk?: boolean;
}

/** Every language the site has. English is complete and the fallback for any missing key. */
export const LOCALES: Record<string, Locale> = {
	en: { name: "English", messages: en },
	de: { name: "Deutsch", messages: de },
	es: { name: "Español", messages: es },
	ja: { name: "日本語", messages: ja, cjk: true },
	zh: { name: "中文", messages: zh, cjk: true },
};

export const DEFAULT_LOCALE = "en";
const STORAGE_KEY = "isn-docs-locale";

export const i18n = new I18n(Object.fromEntries(Object.entries(LOCALES).map(([code, l]) => [code, l.messages])));
i18n.defaultLocale = DEFAULT_LOCALE;
i18n.enableFallback = true;
i18n.locale = initialLocale();
applyLocaleToDOM(i18n.locale);

/** The text for `key` in the current language. */
export function t(key: string, options?: TranslateOptions): string {
	return i18n.t(key, options);
}

/** Switches the language (remembered for the next visit). Unknown codes are ignored. */
export function setLocale(code: string): boolean {
	if (!LOCALES[code]) return false;
	i18n.locale = code;
	try {
		globalThis.localStorage?.setItem(STORAGE_KEY, code);
	} catch {} // storage blocked: the choice lasts for this visit only
	applyLocaleToDOM(code);
	return true;
}

/** `lang` attribute plus the CJK font-stack switch (imba-spectrum-next/theme's `.lang-cjk` class), so
 * Japanese and Chinese render with Spectrum's CJK typeface instead of the Latin sans stack. */
function applyLocaleToDOM(code: string): void {
	if (!globalThis.document) return;
	const root = globalThis.document.documentElement;
	root.lang = code;
	root.classList.toggle("lang-cjk", !!LOCALES[code]?.cjk);
}

/** The saved choice, else the browser's first language we have (exact, then by base: de-AT → de), else English. */
function initialLocale(): string {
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
