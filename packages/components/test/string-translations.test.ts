import { describe, expect, test } from "bun:test";
import { englishStrings, setStrings, stringLocales, strings, stringsIn, stringTranslations } from "../src/lib/strings";

// simba's words in the languages it has (src/lib/strings-translations.ts).

describe("simba's words in other languages", () => {
	test("every translated word is one simba has, and none is empty", () => {
		for (const words of Object.values(stringTranslations)) {
			for (const [key, text] of Object.entries(words)) {
				expect(Object.keys(englishStrings)).toContain(key);
				expect(String(text).trim().length).toBeGreaterThan(0);
			}
		}
	});

	test("German has every word", () => {
		expect(Object.keys(stringTranslations.de ?? {}).sort()).toEqual(Object.keys(englishStrings).sort());
	});

	test("the languages are English first, then the translations", () => {
		expect(stringLocales[0]).toBe("en");
		expect(stringLocales).toEqual(expect.arrayContaining(["de", "es", "ja", "zh"]));
	});

	test("stringsIn fills a language's gaps with English and follows the base language", () => {
		expect(stringsIn("de").loading).toBe("Wird geladen …");
		expect(stringsIn("de-AT").today).toBe("Heute");
		expect(stringsIn("es").today).toBe("Hoy");
		expect(stringsIn("es").noResults).toBe(englishStrings.noResults); // not translated yet
		expect(stringsIn("fr")).toEqual({ ...englishStrings });
	});

	test("setStrings leaves the English as shipped alone", () => {
		const before = { ...strings };
		setStrings(stringsIn("de"));
		expect(strings.loading).toBe("Wird geladen …");
		expect(englishStrings.loading).toBe("Loading…");
		expect(Object.isFrozen(englishStrings)).toBe(true);
		setStrings(before);
	});
});
