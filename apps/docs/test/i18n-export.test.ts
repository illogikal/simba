import { describe, expect, test } from "bun:test";
import { editsAsFragment, editsAsJson } from "../src/i18n/export";
import type { Override } from "../src/i18n/overrides";

function made(locale: string, key: string, value: string): Override {
	return { locale, key, value, source: "abc12345", createdAt: 1, updatedAt: 1 };
}

const at = new Date("2026-03-04T00:00:00Z");

describe("edits as a block to paste into a locale file", () => {
	test("nested the way the locale files are", () => {
		const text = editsAsFragment([made("de", "app.home.title", "Startseite")], { locale: "de", at });
		expect(text).toContain("app: {");
		expect(text).toContain("\thome: {");
		expect(text).toContain('\t\ttitle: "Startseite",');
	});

	test("keys under one parent end up in one branch", () => {
		const text = editsAsFragment([made("de", "nav.next", "Weiter"), made("de", "nav.back", "Zurück")], {
			locale: "de",
			at,
		});
		expect(text.match(/nav: \{/g)?.length).toBe(1);
		expect(text).toContain('next: "Weiter",');
		expect(text).toContain('back: "Zurück",');
	});

	test("only the language asked for", () => {
		const text = editsAsFragment([made("de", "a.b", "deutsch"), made("es", "a.b", "español")], { locale: "de", at });
		expect(text).toContain("deutsch");
		expect(text).not.toContain("español");
		expect(text).toContain("1 edit");
	});

	test("the count and date are in the comment, and the plural is right", () => {
		const one = editsAsFragment([made("de", "a.b", "x")], { locale: "de", at });
		expect(one).toContain('// 1 edit for "de"');
		expect(one).toContain("// taken 2026-03-04");
		const two = editsAsFragment([made("de", "a.b", "x"), made("de", "a.c", "y")], { locale: "de", at });
		expect(two).toContain("// 2 edits");
	});

	// Dropping an edit because its English moved would be worse than handing it over with a
	// warning: the person merging can read it, this file cannot.
	test("stale edits are named in the comment and still exported", () => {
		const text = editsAsFragment([made("de", "a.b", "x")], { locale: "de", at, stale: ["a.b"] });
		expect(text).toContain("//   a.b");
		expect(text).toContain("since changed");
		expect(text).toContain('b: "x",');
	});

	test("one stale edit reads as one, not as one were", () => {
		const text = editsAsFragment([made("de", "a.b", "x")], { locale: "de", at, stale: ["a.b"] });
		expect(text).toContain("1 of these was written");
	});

	test("nothing edited says so rather than printing an empty object", () => {
		const text = editsAsFragment([], { locale: "de", at });
		expect(text).toContain("nothing has been edited yet");
		expect(text).not.toContain("{");
	});

	test("quotes and newlines in a value survive", () => {
		const text = editsAsFragment([made("de", "a.b", 'He said "hi"\nthen left')], { locale: "de", at });
		expect(text).toContain('b: "He said \\"hi\\"\\nthen left",');
	});

	// A key with a dash or a digit-leading segment is not a bare identifier, so it has to be
	// quoted or the fragment will not parse where it is pasted.
	test("a key that is not an identifier is quoted", () => {
		const text = editsAsFragment([made("de", "components.action-bar.name", "Aktionsleiste")], { locale: "de", at });
		expect(text).toContain('"action-bar": {');
		expect(text).toContain("components: {");
	});

	test("what comes out parses as the object it claims to be", () => {
		const text = editsAsFragment([made("de", "a.b.c", "x"), made("de", "a.d", "y")], { locale: "de", at });
		const body = text
			.split("\n")
			.filter((line) => !line.startsWith("//"))
			.join("\n");
		expect(() => new Function(`return {${body}}`)()).not.toThrow();
		expect(new Function(`return {${body}}`)()).toEqual({ a: { b: { c: "x" }, d: "y" } });
	});
});

describe("edits as JSON, for a tool rather than a person", () => {
	test("flat, keyed by the dotted key", () => {
		const text = editsAsJson([made("de", "a.b.c", "x"), made("es", "a.b.c", "y")], "de");
		expect(JSON.parse(text)).toEqual({ "a.b.c": "x" });
	});

	test("nothing edited is an empty object, not a comment", () => {
		expect(JSON.parse(editsAsJson([], "de"))).toEqual({});
	});
});
