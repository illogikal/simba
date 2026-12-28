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

	test("every language has every word", () => {
		for (const lang of ["de", "es", "ja", "zh"]) {
			expect([lang, Object.keys(stringTranslations[lang] ?? {}).sort()]).toEqual([
				lang,
				Object.keys(englishStrings).sort(),
			]);
		}
	});

	test("the languages are English first, then the translations", () => {
		expect(stringLocales[0]).toBe("en");
		expect(stringLocales).toEqual(expect.arrayContaining(["de", "es", "ja", "zh"]));
	});

	test("stringsIn fills a language's gaps with English and follows the base language", () => {
		expect(stringsIn("de").loading).toBe("Wird geladen …");
		expect(stringsIn("de-AT").today).toBe("Heute");
		expect(stringsIn("es").today).toBe("Hoy");
		expect(stringsIn("fr").noResults).toBe(englishStrings.noResults); // a language simba hasn't
		expect(stringsIn("fr")).toEqual({ ...englishStrings });
		// a language that has some of them still answers for every key
		expect(Object.keys(stringsIn("es")).sort()).toEqual(Object.keys(englishStrings).sort());
	});

	// The test above checks the keys; this checks what is under them. A gap filled with `undefined`
	// or an empty string would satisfy a key comparison and still render a component with a blank
	// where its label should be.
	test("no language leaves a word undefined or empty", () => {
		for (const code of stringLocales) {
			const words = stringsIn(code) as Record<string, string>;
			for (const key of Object.keys(englishStrings)) {
				expect([code, key, typeof words[key]]).toEqual([code, key, "string"]);
				expect([code, key, words[key]]).not.toEqual([code, key, ""]);
			}
		}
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

describe("the colour picker's and the audio player's words", () => {
	const NEW = [
		"color",
		"colors",
		"recent",
		"recentColors",
		"colorSpace",
		"eyedropper",
		"eyedropperHint",
		"chooseColor",
		"chooseColorFor",
		"clearColor",
		"colorPicker",
		"cssVariables",
		"noVariable",
		"audioPlayer",
		"play",
		"pause",
		"mute",
		"unmute",
		"seek",
		"volume",
		"playbackSpeed",
		"download",
		"soundFailed",
		"dial",
	] as const;

	test("every language simba has gives all of them", () => {
		for (const lang of ["de", "es", "ja", "zh"]) {
			const missing = NEW.filter((k) => !(k in (stringTranslations[lang] ?? {})));
			expect({ lang, missing }).toEqual({ lang, missing: [] });
		}
	});

	test("the swatch's name keeps the field's label in every language", () => {
		for (const lang of ["en", "de", "es", "ja", "zh"]) expect(stringsIn(lang).chooseColorFor).toContain("{label}");
	});
});
