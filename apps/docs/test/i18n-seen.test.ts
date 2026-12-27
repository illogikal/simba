import { beforeEach, describe, expect, test } from "bun:test";
import { existsSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import en from "../src/i18n/locales/en";
import { forgetSeen, note, routesSeen, seenAnywhere, seenOn, seenOptional } from "../src/i18n/seen";

describe("which keys rendered on which page", () => {
	beforeEach(forgetSeen);

	test("a key is remembered against the page it was rendered on", () => {
		note("themePage.title", "/theme");
		note("app.guides", "/theme");
		note("data.title", "/data");
		expect(seenOn("/theme").sort()).toEqual(["app.guides", "themePage.title"]);
		expect(seenOn("/data")).toEqual(["data.title"]);
		expect(seenOn("/nowhere")).toEqual([]);
	});

	test("most recently rendered comes first", () => {
		note("a", "/x");
		note("b", "/x");
		note("c", "/x");
		expect(seenOn("/x")).toEqual(["c", "b", "a"]);
	});

	test("rendering a key again moves it up rather than repeating it", () => {
		note("a", "/x");
		note("b", "/x");
		note("a", "/x");
		expect(seenOn("/x")).toEqual(["a", "b"]);
	});

	// The studio opens on the page you came from, so its own keys must not displace that page's.
	test("one page's keys do not disturb another's", () => {
		note("themePage.title", "/theme");
		note("text.studio", "/text");
		expect(seenOn("/theme")).toEqual(["themePage.title"]);
		expect(routesSeen().sort()).toEqual(["/text", "/theme"]);
	});

	test("everything seen, past the cap kept for the recent list", () => {
		for (let i = 0; i < 900; i++) note(`key.${i}`, "/many");
		expect(seenOn("/many").length).toBe(900);
		expect(seenAnywhere().length).toBe(900);
	});

	test("an ask carrying a default is noted as one that may not exist", () => {
		note("components.button.props.icon.placeholder", "/components/button", true);
		note("components.button.name", "/components/button");
		expect(seenOptional()).toEqual(["components.button.props.icon.placeholder"]);
		expect(seenOn("/components/button")).toContain("components.button.name");
	});
});

describe("the strings that moved beside their components", () => {
	const src = resolve(import.meta.dir, "../src");
	const LOCALES = ["en", "de", "es", "ja", "zh"];
	const folders = (where: string) =>
		readdirSync(join(src, where), { withFileTypes: true })
			.filter((d) => d.isDirectory())
			.map((d) => d.name);

	test("every component has a file for every language", () => {
		const missing: string[] = [];
		for (const id of folders("components"))
			for (const code of LOCALES)
				if (!existsSync(join(src, "components", id, `${id}.${code}.ts`))) missing.push(`${id}.${code}.ts`);
		expect(missing).toEqual([]);
	});

	test("every Showcase template has a file for every language", () => {
		const missing: string[] = [];
		for (const id of folders("showcase"))
			for (const code of LOCALES)
				if (!existsSync(join(src, "showcase", id, `${id}.${code}.ts`))) missing.push(`${id}.${code}.ts`);
		expect(missing).toEqual([]);
	});

	// The assembled tree is what i18n-js, the `Messages` type and the parity test all see. If a
	// component's file stopped being gathered, its words would vanish from the site quietly.
	test("the assembled components section covers every component folder", () => {
		const assembled = Object.keys((en as { components: Record<string, unknown> }).components);
		expect(assembled.sort()).toEqual(folders("components").sort());
	});

	test("the assembled showcase section holds the templates beside the page's own words", () => {
		const showcase = (en as { showcase: Record<string, unknown> }).showcase;
		for (const id of folders("showcase")) expect(showcase).toHaveProperty(id);
		// and the page chrome is still there, not displaced by the templates
		for (const key of ["title", "description", "lines", "view", "views", "sourceFiles"])
			expect(showcase).toHaveProperty(key);
	});
});
