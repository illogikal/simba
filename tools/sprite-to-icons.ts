/**
 * Turns an SVG sprite into icons you can host.
 *
 *   bun run icons:split <sprite> <out> [--json] [--prefix <text>] [--size <n>]
 *
 * A sprite is one `<svg>` holding a `<symbol id="…">` per icon — the shape an app inlines in
 * its HTML so `<use href="#id">` can draw from it. That costs every visitor the whole library
 * before they have seen one icon, so this writes the symbols out as separate files instead:
 *
 *   out/18/Edit.svg       out/24/Edit.svg       out/ui/Chevron100.svg
 *   out/index.json        every name, for a picker
 *
 * Point a pack at the folder and a page fetches only what it draws, each file cached on its
 * own for as long as the browser keeps it:
 *
 *   registerIconPack(urlIconPack({ name: 'acme', baseUrl: 'https://icons.acme.com', sizes: [18, 24] }))
 *   <Icon name='acme:Edit'>
 *
 * With `--json` it writes one bundle instead — `out/icons.json`, a map of name to drawing —
 * for `spriteIconPack`, which is one request for the lot. That suits a small set; for a
 * library of thousands the files above cost far less.
 *
 * The sprite can be any text file holding the symbols: an .svg, an .html, or a tag file like
 * the old library's icons.imba.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

interface Symbolicon {
	/** where the file goes, under the output folder */
	path: string;
	/** the name a page asks for */
	name: string;
	svg: string;
}

const args = process.argv.slice(2);
const flags = new Map<string, string>();
const rest: string[] = [];
for (let i = 0; i < args.length; i++) {
	const arg = args[i] ?? "";
	if (arg.startsWith("--")) {
		const next = args[i + 1];
		if (next && !next.startsWith("--")) {
			flags.set(arg.slice(2), next);
			i++;
		} else {
			flags.set(arg.slice(2), "true");
		}
	} else rest.push(arg);
}

const [spritePath, outPath] = rest;
if (!spritePath || !outPath) {
	console.error("usage: bun run icons:split <sprite> <out> [--json] [--prefix <text>] [--size <n>]");
	process.exit(1);
}

const prefix = flags.get("prefix") ?? "";
const forcedSize = flags.get("size");
const asJson = flags.has("json");

/** Where an icon goes, from the id it had in the sprite. */
function place(id: string): { path: string; name: string } {
	if (prefix && id.startsWith(prefix)) {
		const name = id.slice(prefix.length);
		return { path: forcedSize ? `${forcedSize}/${name}.svg` : `${name}.svg`, name };
	}
	// the shapes Spectrum's own sprites use: a size in the id, or the UI icon set
	const sized = /^spectrum-icon-(\d+)-(.+)$/.exec(id);
	if (sized) return { path: `${sized[1]}/${sized[2]}.svg`, name: sized[2] ?? id };
	const ui = /^spectrum-css-icon-(.+)$/.exec(id);
	if (ui) return { path: `ui/${ui[1]}.svg`, name: ui[1] ?? id };
	return { path: forcedSize ? `${forcedSize}/${id}.svg` : `${id}.svg`, name: id };
}

/**
 * Every `<symbol>` in the sprite, as a standalone SVG.
 *
 * A sprite written as markup closes its symbols; one written as an Imba tag tree does not —
 * there each symbol runs to the next line indented no deeper than it is. Both are read.
 */
function read(text: string): Symbolicon[] {
	const closed = /<symbol\b[^>]*>[\s\S]*?<\/symbol>/i.test(text);
	return closed ? readClosed(text) : readIndented(text);
}

function readClosed(text: string): Symbolicon[] {
	const icons: Symbolicon[] = [];
	for (const match of text.matchAll(/<symbol\b([^>]*)>([\s\S]*?)<\/symbol>/gi)) {
		const attrs = match[1] ?? "";
		const body = (match[2] ?? "").trim();
		const id = /\bid\s*=\s*["']([^"']+)["']/i.exec(attrs)?.[1];
		if (!id || !body) continue;
		const viewBox = /\bviewBox\s*=\s*["']([^"']+)["']/i.exec(attrs)?.[1];
		const where = place(id);
		const open = viewBox
			? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">`
			: '<svg xmlns="http://www.w3.org/2000/svg">';
		icons.push({ ...where, svg: `${open}${body}</svg>\n` });
	}
	return icons;
}

function readIndented(text: string): Symbolicon[] {
	const lines = text.split("\n");
	const icons: Symbolicon[] = [];
	for (let i = 0; i < lines.length; i++) {
		const line = lines[i] ?? "";
		const opening = /^(\s*)<symbol\b([^>]*)>\s*$/.exec(line);
		if (!opening) continue;
		const indent = (opening[1] ?? "").length;
		const attrs = opening[2] ?? "";
		const id = /\bid\s*=\s*["']([^"']+)["']/i.exec(attrs)?.[1];
		if (!id) continue;
		const drawing: string[] = [];
		let j = i + 1;
		while (j < lines.length) {
			const next = lines[j] ?? "";
			if (next.trim() !== "" && next.length - next.trimStart().length <= indent) break;
			if (next.trim() !== "") drawing.push(next.trim());
			j++;
		}
		i = j - 1;
		const body = drawing.join("");
		if (!body) continue;
		const viewBox = /\bviewBox\s*=\s*["']([^"']+)["']/i.exec(attrs)?.[1];
		const where = place(id);
		const open = viewBox
			? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">`
			: '<svg xmlns="http://www.w3.org/2000/svg">';
		icons.push({ ...where, svg: `${open}${body}</svg>\n` });
	}
	return icons;
}

const text = readFileSync(resolve(spritePath), "utf8");
const icons = read(text);
if (icons.length === 0) {
	console.error(`no <symbol> elements in ${spritePath}`);
	process.exit(1);
}

const out = resolve(outPath);
mkdirSync(out, { recursive: true });

if (asJson) {
	const bundle: Record<string, string> = {};
	for (const icon of icons) bundle[icon.name] = icon.svg.trim();
	writeFileSync(join(out, "icons.json"), `${JSON.stringify(bundle)}\n`);
	console.log(`wrote ${icons.length} icons to ${join(outPath, "icons.json")}`);
} else {
	const names = new Set<string>();
	for (const icon of icons) {
		const file = join(out, icon.path);
		mkdirSync(dirname(file), { recursive: true });
		writeFileSync(file, icon.svg);
		names.add(icon.name);
	}
	writeFileSync(join(out, "index.json"), `${JSON.stringify([...names].sort())}\n`);
	console.log(`wrote ${icons.length} icons (${names.size} names) to ${outPath}`);
}
