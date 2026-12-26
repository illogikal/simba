/**
 * Writes the Showcase page's words into all five locale files: the `guides.showcase` nav label
 * and the top-level `showcase` block, taken from tools/showcase-locales/<lang>.ts. Running it
 * again replaces the block, so edit the words there and re-run, never in the locale files.
 * Run with `bun run tools/showcase-locales.ts` (it formats the locale files afterwards).
 */
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dir, "..");
const localeDir = join(root, "apps/docs/src/i18n/locales");
const LANGS = ["en", "de", "es", "ja", "zh"] as const;

type Words = { nav: string; showcase: Record<string, unknown> };

/** A JS object literal for the locale file: unquoted keys where they are identifiers. */
function literal(value: unknown, depth: number): string {
	if (typeof value === "string") return JSON.stringify(value);
	const pad = "\t".repeat(depth + 1);
	const entries = Object.entries(value as Record<string, unknown>).map(([key, v]) => {
		const name = /^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key);
		return `${pad}${name}: ${literal(v, depth + 1)},`;
	});
	return `{\n${entries.join("\n")}\n${"\t".repeat(depth)}}`;
}

/** Index just past the `}` that closes the `{` at `open`, skipping strings. */
function closing(text: string, open: number): number {
	let depth = 0;
	for (let i = open; i < text.length; i++) {
		const c = text[i];
		if (c === '"' || c === "'" || c === "`") {
			for (i++; i < text.length && text[i] !== c; i++) if (text[i] === "\\") i++;
		} else if (c === "{") depth++;
		else if (c === "}" && --depth === 0) return i + 1;
	}
	throw new Error("unbalanced braces");
}

// `bun run tools/showcase-locales.ts en` writes only the languages named
const only = process.argv.slice(2);
for (const lang of LANGS.filter((l) => !only.length || only.includes(l))) {
	const { words } = (await import(`./showcase-locales/${lang}.ts`)) as { words: Words };
	const file = join(localeDir, `${lang}.ts`);
	let text = readFileSync(file, "utf8");

	// the nav label, inside `guides`
	const guides = text.indexOf("\tguides: {");
	if (guides < 0) throw new Error(`${lang}: no guides block`);
	const guidesEnd = closing(text, text.indexOf("{", guides));
	let block = text.slice(guides, guidesEnd).replace(/\n\t\tshowcase: [^\n]*/, "");
	block = block.replace(/\n\t}$/, `\n\t\tshowcase: ${JSON.stringify(words.nav)},\n\t}`);
	text = text.slice(0, guides) + block + text.slice(guidesEnd);

	// the page's own block, at the top level (replaced if it is already there)
	const own = `\tshowcase: ${literal(words.showcase, 1)},\n`;
	const start = text.indexOf("\n\tshowcase: {");
	if (start >= 0) {
		let end = closing(text, text.indexOf("{", start + 1));
		if (text[end] === ",") end++;
		text = `${text.slice(0, start + 1)}${own.trimEnd()}${text.slice(end)}`;
	} else {
		const last = text.lastIndexOf("};");
		text = `${text.slice(0, last)}${own}${text.slice(last)}`;
	}
	writeFileSync(file, text);
	console.log(`${lang}: showcase words written`);
}

spawnSync("bunx", ["biome", "format", "--write", localeDir], { cwd: root, stdio: "inherit" });
