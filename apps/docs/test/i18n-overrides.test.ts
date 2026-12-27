import { describe, expect, test } from "bun:test";
import { asMessages, asTime, fromOverrideKey, hashSource, merge, nest, overrideKey } from "../src/i18n/overrides";

describe("hashing the text an edit was made against", () => {
	test("the same text gives the same hash, and different text does not", () => {
		expect(hashSource("Hello")).toBe(hashSource("Hello"));
		expect(hashSource("Hello")).not.toBe(hashSource("Hello there"));
		expect(hashSource("Hello")).not.toBe(hashSource("hello"));
	});

	test("it is eight hex characters, whatever the text", () => {
		for (const text of ["", "a", "Hello", "a".repeat(5000), "日本語のテキスト", "%{count} items"]) {
			expect(hashSource(text)).toMatch(/^[0-9a-f]{8}$/);
		}
	});

	// A hash of the empty string is a real hash, not an empty one, which is why the store keeps ''
	// for an edit made against nothing rather than calling this.
	test("the empty string hashes to something, which is the trap", () => {
		expect(hashSource("")).toMatch(/^[0-9a-f]{8}$/);
		expect(hashSource("")).not.toBe("");
	});

	test("a one-character change changes it", () => {
		expect(hashSource("Copy link")).not.toBe(hashSource("Copy Link"));
		expect(hashSource("Show more")).not.toBe(hashSource("Show more "));
	});
});

describe("how an override is keyed", () => {
	test("there and back", () => {
		const stored = overrideKey("de", "app.home.description");
		expect(fromOverrideKey(stored)).toEqual({ locale: "de", key: "app.home.description" });
	});

	test("a key with dots in it survives, because the parts are not split on one", () => {
		const stored = overrideKey("ja", "parse.unknown.name");
		expect(fromOverrideKey(stored).key).toBe("parse.unknown.name");
	});

	test("two languages of one key do not collide", () => {
		expect(overrideKey("de", "a")).not.toBe(overrideKey("es", "a"));
	});
});

describe("edits as the nested object a locale file is", () => {
	test("a dotted key becomes nested objects", () => {
		expect(nest("a.b.c", "x")).toEqual({ a: { b: { c: "x" } } });
		expect(nest("top", "x")).toEqual({ top: "x" });
	});

	test("merging keeps both branches", () => {
		const into: Record<string, unknown> = { a: { b: "one" } };
		merge(into, { a: { c: "two" } });
		expect(into).toEqual({ a: { b: "one", c: "two" } });
	});

	test("merging replaces a leaf rather than growing it", () => {
		const into: Record<string, unknown> = { a: { b: "one" } };
		merge(into, { a: { b: "two" } });
		expect(into).toEqual({ a: { b: "two" } });
	});

	test("several edits become one object, ready for i18n-js or a locale file", () => {
		const made = asMessages([
			{ locale: "de", key: "app.home.why", value: "Warum", source: "", createdAt: 0, updatedAt: 0 },
			{ locale: "de", key: "app.home.start", value: "Anfangen", source: "", createdAt: 0, updatedAt: 0 },
			{ locale: "de", key: "docPage.copyLink", value: "Link kopieren", source: "", createdAt: 0, updatedAt: 0 },
		]);
		expect(made).toEqual({
			app: { home: { why: "Warum", start: "Anfangen" } },
			docPage: { copyLink: "Link kopieren" },
		});
	});

	test("no edits is an empty object, not null", () => {
		expect(asMessages([])).toEqual({});
	});
});

describe("times for a file comment", () => {
	test("a time that was never set reads as nothing", () => {
		expect(asTime(0)).toBe("");
	});

	test("a real time is a date and a clock, in UTC", () => {
		expect(asTime(Date.UTC(2026, 11, 26, 18, 30))).toBe("2026-12-26 18:30 UTC");
	});
});
