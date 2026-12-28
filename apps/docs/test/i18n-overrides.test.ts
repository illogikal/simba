import { afterEach, describe, expect, test } from "bun:test";
// @ts-expect-error Imba module
import { app } from "../src/app.store.imba";
import { editText, forgetText, loadLocale, staleEdits, t } from "../src/i18n/index";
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

describe("editing text, and taking the edit back", () => {
	const KEY = "app.components";

	afterEach(async () => {
		await forgetText("en", KEY);
		await forgetText("de", KEY);
		app.i18n.clear();
	});

	test("an edit shows through `t` straight away", () => {
		const before = t(KEY);
		editText("en", KEY, "Bits and pieces");
		expect(t(KEY)).toBe("Bits and pieces");
		expect(t(KEY)).not.toBe(before);
	});

	// Taking the record out is only half of it: the edit was merged into i18n-js's own messages,
	// so without putting the shipped word back the page shows an edit nothing remembers making.
	test("reverting puts the shipped word back, not just the record", async () => {
		const before = t(KEY);
		editText("en", KEY, "Bits and pieces");
		await forgetText("en", KEY);
		expect(app.i18n.at("en", KEY)).toBe(null);
		expect(t(KEY)).toBe(before);
	});

	test("reverting one edit leaves the others standing", async () => {
		editText("en", KEY, "One");
		editText("en", "app.guides", "Two");
		await forgetText("en", KEY);
		expect(t("app.guides")).toBe("Two");
		await forgetText("en", "app.guides");
	});

	// The source hash is the point of the whole design: a translation written against English that
	// later changed is quietly wrong, and only a per-string hash can say which ones.
	test("a translation goes stale when its English changes", async () => {
		await loadLocale("de");
		editText("de", KEY, "Bausteine");
		expect(staleEdits("de").length).toBe(0);
		// the English it was written against now says something else
		editText("en", KEY, "Bits and pieces");
		const stale = staleEdits("de");
		expect(stale.length).toBe(1);
		expect(stale[0].override.key).toBe(KEY);
		expect(stale[0].now).toBe("Bits and pieces");
	});

	// An edit to the source text *is* the source text, so it cannot be stale against itself —
	// without this, every English edit reported as stale the instant it was typed.
	test("an English edit is never stale against itself", () => {
		editText("en", KEY, "Bits and pieces");
		expect(staleEdits("en")).toEqual([]);
	});
});
