import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { loadAllDocs } from "../src/docs/registry";
import { i18n, LOCALES, loadLocale, t } from "../src/i18n/index";
import de from "../src/i18n/locales/de";
import en from "../src/i18n/locales/en";
import es from "../src/i18n/locales/es";
import ja from "../src/i18n/locales/ja";
import zh from "../src/i18n/locales/zh";

/** Every locale file, loaded here rather than through LOCALES: the site fetches them on demand. */
const MESSAGES: Record<string, unknown> = { en, de, es, ja, zh };

const docs = await loadAllDocs();

type Tree = { [key: string]: string | Tree };
const src = join(import.meta.dir, "../src");

/** "a.b.c" → value for every string in the tree */
function flatten(tree: Tree, prefix = ""): Map<string, string> {
	const out = new Map<string, string>();
	for (const [key, value] of Object.entries(tree)) {
		const path = prefix ? `${prefix}.${key}` : key;
		if (typeof value === "string") out.set(path, value);
		else for (const [k, v] of flatten(value, path)) out.set(k, v);
	}
	return out;
}

const placeholders = (text: string) => [...text.matchAll(/%\{(\w+)\}/g)].map((m) => m[1]).sort();
const english = flatten(en as Tree);
const has = (key: string) => english.has(key);
/** a key or a branch of keys (`docPage.tabs` for t("docPage.tabs.{id}")) */
const hasBranch = (prefix: string) => [...english.keys()].some((k) => k.startsWith(`${prefix}.`));

function sourceFiles(dir: string): string[] {
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) return entry.name === "i18n" ? [] : sourceFiles(path);
		return /\.(imba|ts)$/.test(entry.name) && !entry.name.includes(".generated.") ? [path] : [];
	});
}
const files = sourceFiles(src).map((path) => ({ path: relative(src, path), text: readFileSync(path, "utf8") }));

describe("locales", () => {
	test("English is the default and every language has exactly its keys and placeholders", () => {
		expect(i18n.defaultLocale).toBe("en");
		expect(LOCALES.en).toBeDefined();
		// the picker and the locale files must be the same set
		expect(Object.keys(LOCALES).sort()).toEqual(Object.keys(MESSAGES).sort());
		for (const [code, messagesForCode] of Object.entries(MESSAGES)) {
			const messages = flatten(messagesForCode as Tree);
			expect({ code, keys: [...messages.keys()].sort() }).toEqual({ code, keys: [...english.keys()].sort() });
			for (const [key, text] of english)
				expect({ code, key, placeholders: placeholders(messages.get(key)!) }).toEqual({
					code,
					key,
					placeholders: placeholders(text),
				});
		}
	});

	test("loadLocale fetches a language once, and says no to one we don't have", async () => {
		expect(await loadLocale("en")).toBe(true); // in the bundle already
		expect(await loadLocale("de")).toBe(true);
		expect(i18n.translations.de).toBeDefined();
		expect(await loadLocale("de")).toBe(true); // a second call is a no-op
		expect(await loadLocale("kl")).toBe(false);
	});

	test("plural texts have one and other", () => {
		for (const key of english.keys()) if (key.endsWith(".one")) expect(has(`${key.slice(0, -4)}.other`)).toBe(true);
	});

	test("t() fills placeholders and picks plurals", () => {
		expect(t("docPage.code.problems", { count: 1 })).toStartWith("1 problem ");
		expect(t("docPage.code.problems", { count: 3 })).toStartWith("3 problems ");
		expect(t("app.notFound.body", { path: "/x" })).toBe("There is no page at /x.");
	});
});

describe("the source uses only keys that exist", () => {
	test("every t('…') key in the code is in English", () => {
		const missing: string[] = [];
		for (const { path, text } of files)
			for (const m of text.matchAll(/\bt\(\s*(['"`])([\w.-]+(?:\{[^}'"`]*\}[\w.-]*)*)\1/g)) {
				const key = m[2]!;
				const dynamic = key.indexOf("{");
				const ok = dynamic < 0 ? has(key) || hasBranch(key) : hasBranch(key.slice(0, dynamic).replace(/\.$/, ""));
				if (!ok) missing.push(`${path}: ${key}`);
			}
		expect(missing).toEqual([]);
	});

	test("every documented component has all its words, and no stale ones", () => {
		const problems: string[] = [];
		for (const spec of docs) {
			const base = `components.${spec.id}`;
			const need = [`${base}.name`, `${base}.description`];
			for (const [key, prop] of Object.entries(spec.props)) {
				// A prop a component inherited is documented where it came from: a DataPicker's
				// `size` reads the combo box's words, so asking for them again here would be
				// asking every language to say the same thing twice. See `inheritsFrom` in
				// docs/spec.ts. The shared `docs.groups.*` and `docs.values.*` keys below are
				// still needed either way — those belong to no one component.
				if (!prop.from) need.push(`${base}.props.${key}.description`);
				if (prop.group) need.push(`docs.groups.${prop.group}`);
				for (const option of prop.options ?? [])
					if (option.label !== option.value || has(`docs.values.${option.value}`))
						need.push(`docs.values.${option.value}`);
			}
			for (const preset of spec.presets ?? []) need.push(`${base}.presets.${preset.id}`);
			for (const slot of spec.slots ?? []) need.push(`${base}.slots.${slot.name}`);
			for (const event of spec.events ?? []) need.push(`${base}.events.${event.name}`);
			for (const key of need) if (!has(key)) problems.push(`missing ${key}`);
			const placeholders = new Set(Object.keys(spec.props).map((k) => `${base}.props.${k}.placeholder`));
			// `<id>.demo.*` is the preview's own content: a component that holds other components
			// — an action group, an action bar — has nothing to show without some, and those words
			// are read on the page, so they are translated like any other text
			const extra = (key: string) => placeholders.has(key) || key.startsWith(`${base}.demo.`);
			for (const key of english.keys())
				if (key.startsWith(`${base}.`) && !need.includes(key) && !extra(key)) problems.push(`stale ${key}`);
		}
		const ids = new Set(docs.map((d) => d.id));
		for (const key of english.keys()) {
			const id = /^components\.([\w-]+)\./.exec(key)?.[1];
			if (id && !ids.has(id)) problems.push(`no component ${id}: ${key}`);
		}
		expect(problems).toEqual([]);
	});

	test("no page text is left in the code", () => {
		// tag content or a text attribute that starts with a word; file names, units and the brand are fine
		const allowed = /^(simba|Aa)$|[./]/;
		const found: string[] = [];
		for (const { path, text } of files) {
			if (!path.endsWith(".imba")) continue;
			let inCode = false; // inside a """ code sample """
			text.split("\n").forEach((line, i) => {
				const fences = line.split('"""').length - 1;
				const wasCode = inCode;
				if (fences % 2) inCode = !inCode;
				if (wasCode || fences || /^\s*#/.test(line)) return;
				const texts = [
					...line.matchAll(/(?:^\s*|>\s+|\?\s|:\s)(['"])([A-Z][^'"{]*[a-z][^'"{]*)\1/g),
					...line.matchAll(/\b(?:aria-label|placeholder|title|alt)=(['"])([A-Za-z][^'"]*)\1/g),
				];
				for (const m of texts) if (!allowed.test(m[2]!)) found.push(`${path}:${i + 1} ${m[2]}`);
			});
		}
		expect(found).toEqual([]);
	});
});
