import { afterEach, describe, expect, test } from "bun:test";
import { englishStrings, setStrings, stringsIn } from "simba";
import { inPageLanguage } from "../src/docs/page-words";
import type { DocSpec } from "../src/docs/spec";

const spec = {
	props: {
		previousLabel: { type: "string", default: "Previous" },
		label: { type: "string", default: "" },
		heading: { type: "string", default: "Heading" },
	},
} as unknown as DocSpec;

afterEach(() => setStrings(englishStrings));

describe("simba's own words in the playground", () => {
	test("a prop at its English default that is one of simba's words goes in the page's language", () => {
		setStrings(stringsIn("de"));
		const values = { previousLabel: "Previous", label: "", heading: "Heading" };
		expect(inPageLanguage(spec, values)).toEqual({ previousLabel: "Zurück", label: "", heading: "Heading" });
	});

	test("a value someone typed, and English pages, are left as they are", () => {
		setStrings(stringsIn("de"));
		const typed = { previousLabel: "Back", label: "", heading: "Heading" };
		expect(inPageLanguage(spec, typed)).toBe(typed);
		setStrings(englishStrings);
		const english = { previousLabel: "Previous", label: "", heading: "Heading" };
		expect(inPageLanguage(spec, english)).toBe(english);
	});
});
