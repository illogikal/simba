/**
 * Copies Adobe Spectrum CSS into Imba style files: each `.styles.imba` file holds the
 * Spectrum rules of one package as Imba `global css` blocks, next to the component that
 * uses them (button.imba + button.styles.imba).
 *
 *   bun run styles            regenerate every file after updating a @spectrum-css package
 *   bun run styles --check    fail if a file is out of date (used by the tests)
 *
 * The conversion keeps Spectrum's selectors, order and values, and only changes what Imba
 * writes differently:
 *
 *   :hover :focus :focus-visible :active :disabled :empty :after :before   →  @hover @focus … @after
 *   :not(…)                                                               →  @not(…)
 *   @media (…) { … }                                                      →  global css @media(…) with nested rules
 *   transition: …                                                         →  transition-property / -duration / -timing-function / -delay
 *                                                                            (Imba turns `transition` into its own tween system)
 *   inset: x                                                              →  inset-block + inset-inline
 *                                                                            (Imba's `inset` also sets position:absolute)
 *   transparent / white / black                                           →  rgb(0 0 0 / 0%) / rgb(255 255 255) / rgb(0 0 0)
 *                                                                            (Imba rewrites these keywords, even in custom
 *                                                                            properties: `transparent` became transparent white)
 *
 * Imba adds `:not(._0)` to every global rule, which raises all of them by the same amount,
 * so Spectrum's own cascade between its rules is unchanged.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative, resolve } from "node:path";

// the component library: SOURCES paths and the @spectrum-css packages are its own
const root = resolve(import.meta.dir, "../packages/components");
const require = createRequire(join(root, "package.json"));

export interface StyleSource {
	/** generated file, relative to packages/components */
	out: string;
	/** what the styles are for, used in the header */
	title: string;
	/** CSS files inside the package, in cascade order */
	files: string[];
	package: string;
	/** the design tokens: leave out the tokens of Spectrum components simba doesn't have */
	tokens?: boolean;
}

export const SOURCES: StyleSource[] = [
	{
		out: "src/theme/tokens.styles.imba",
		title: "Spectrum design tokens (global, light, dark, medium, large)",
		package: "@spectrum-css/tokens",
		files: ["dist/css/index.css"],
		tokens: true,
	},
	{
		out: "src/components/button/button.styles.imba",
		title: "Spectrum button (base + Spectrum theme, then the Express theme)",
		package: "@spectrum-css/button",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/icon/icon.styles.imba",
		title: "Spectrum icon (sizes and fill)",
		package: "@spectrum-css/icon",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/progress-circle/progress-circle.styles.imba",
		title: "Spectrum progress circle (base + Spectrum theme, then the Express theme)",
		package: "@spectrum-css/progresscircle",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
];

// ---------------------------------------------------------------- CSS parsing

type Decl = [property: string, value: string];
type Node =
	| { kind: "rule"; selector: string; decls: Decl[] }
	| { kind: "at"; name: string; params: string; children: Node[] };

function stripComments(css: string): string {
	return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

/** Index of the `}` that closes the block opened at `open`, skipping strings and parens. */
function blockEnd(css: string, open: number): number {
	let depth = 0;
	let quote = "";
	for (let i = open; i < css.length; i++) {
		const ch = css[i]!;
		if (quote) {
			if (ch === "\\") i++;
			else if (ch === quote) quote = "";
			continue;
		}
		if (ch === '"' || ch === "'") quote = ch;
		else if (ch === "{") depth++;
		else if (ch === "}" && --depth === 0) return i;
	}
	throw new Error("Unclosed block in CSS");
}

/** Splits on `sep` outside strings, parentheses and brackets. */
export function splitTop(text: string, sep: string): string[] {
	const parts: string[] = [];
	let depth = 0;
	let quote = "";
	let start = 0;
	for (let i = 0; i < text.length; i++) {
		const ch = text[i]!;
		if (quote) {
			if (ch === "\\") i++;
			else if (ch === quote) quote = "";
			continue;
		}
		if (ch === '"' || ch === "'") quote = ch;
		else if (ch === "(" || ch === "[") depth++;
		else if (ch === ")" || ch === "]") depth--;
		else if (ch === sep && depth === 0) {
			parts.push(text.slice(start, i));
			start = i + 1;
		}
	}
	parts.push(text.slice(start));
	return parts.map((p) => p.trim()).filter(Boolean);
}

function parseDecls(body: string): Decl[] {
	return splitTop(body, ";").map((decl) => {
		const colon = decl.indexOf(":");
		if (colon < 0) throw new Error(`Not a declaration: ${decl}`);
		return [
			decl.slice(0, colon).trim(),
			decl
				.slice(colon + 1)
				.replace(/\s+/g, " ")
				.trim(),
		] as Decl;
	});
}

export function parseCss(css: string): Node[] {
	const text = stripComments(css);
	const nodes: Node[] = [];
	let i = 0;
	while (i < text.length) {
		const open = text.indexOf("{", i);
		if (open < 0) {
			if (text.slice(i).trim()) throw new Error(`Unexpected CSS: ${text.slice(i, i + 60)}`);
			break;
		}
		const head = text.slice(i, open).replace(/\s+/g, " ").trim();
		const close = blockEnd(text, open);
		const body = text.slice(open + 1, close);
		if (head.startsWith("@")) {
			const [, name, params] = /^@([\w-]+)\s*(.*)$/.exec(head)!;
			nodes.push({ kind: "at", name: name!, params: params!.trim(), children: parseCss(body) });
		} else {
			nodes.push({ kind: "rule", selector: head, decls: parseDecls(body) });
		}
		i = close + 1;
	}
	return nodes;
}

// ---------------------------------------------------------------- conversion to Imba

const PSEUDO_TO_MODIFIER = [
	"focus-visible",
	"focus-within",
	"focus",
	"hover",
	"active",
	"disabled",
	"empty",
	"checked",
	"after",
	"before",
	"placeholder",
	"first-child",
	"last-child",
];

const PSEUDO_PATTERN = new RegExp(`::?(${PSEUDO_TO_MODIFIER.join("|")})(?![\\w-])`, "g");

export function convertSelector(selector: string): string {
	return splitTop(selector, ",")
		.map((part) =>
			part
				.replace(/\s+/g, " ")
				.replace(/:not\(/g, "@not(")
				// Imba fails on `:lang(ja)`; its own form is `@lang(ja)`
				.replace(/:lang\(/g, "@lang(")
				.replace(PSEUDO_PATTERN, "@$1"),
		)
		.join(", ");
}

const TIMING =
	/^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end|steps\(.*\)|cubic-bezier\(.*\)|linear\(.*\))$/;

/** `transition` shorthand → longhands (Imba rewrites the shorthand into its own tween system). */
export function expandTransition(value: string): Decl[] {
	const items = splitTop(value, ",");
	const props: string[] = [];
	const durations: string[] = [];
	const timings: string[] = [];
	const delays: string[] = [];
	for (const item of items) {
		const tokens = splitTop(item.replace(/\s+/g, " "), " ");
		let property = "all";
		let duration = "0s";
		let timing = "ease";
		let delay = "0s";
		let times = 0;
		for (const token of tokens) {
			if (TIMING.test(token)) timing = token;
			else if (/^(-?[\d.]+m?s|var\(|calc\()/.test(token)) {
				if (times++ === 0) duration = token;
				else delay = token;
			} else property = token;
		}
		props.push(property);
		durations.push(duration);
		timings.push(timing);
		delays.push(delay);
	}
	const out: Decl[] = [
		["transition-property", props.join(", ")],
		["transition-duration", durations.join(", ")],
		["transition-timing-function", timings.join(", ")],
	];
	// always all four: like the shorthand, a later rule must reset an earlier rule's delay
	out.push(["transition-delay", delays.join(", ")]);
	return out;
}

const KEYWORD_COLORS: Record<string, string> = {
	transparent: "rgb(0 0 0 / 0%)",
	white: "rgb(255 255 255)",
	black: "rgb(0 0 0)",
};

/** Spells the color keywords Imba would rewrite as rgb(), outside strings and var() names. */
export function protectKeywords(value: string): string {
	return value.replace(
		/(^|[\s,(])(transparent|white|black)(?=$|[\s,)])/g,
		(_m, before, word) => before + KEYWORD_COLORS[word],
	);
}

export function convertDecl([property, rawValue]: Decl): Decl[] {
	if (/!important/i.test(rawValue))
		throw new Error(`!important is not supported by Imba css: ${property}: ${rawValue}`);
	const value = /["']/.test(rawValue) ? rawValue : protectKeywords(rawValue);
	if (property.startsWith("--")) return [[property, value]];
	if (property === "transition") return expandTransition(value);
	if (property === "inset") {
		const parts = splitTop(value, " ");
		if (parts.length === 1)
			return [
				["inset-block", value],
				["inset-inline", value],
			];
		const [top, right = top, bottom = top, left = right] = parts;
		return [
			["top", top!],
			["right", right!],
			["bottom", bottom!],
			["left", left!],
		];
	}
	return [[property, value]];
}

function emit(nodes: Node[], indent: number, top: boolean): string[] {
	const pad = "\t".repeat(indent);
	const lines: string[] = [];
	for (const node of nodes) {
		if (node.kind === "rule") {
			const selector = node.selector.match(/^[\d.]+%|^from$|^to$/) ? node.selector : convertSelector(node.selector);
			lines.push(`${pad}${top ? "global css " : ""}${selector}`);
			for (const decl of node.decls.flatMap(convertDecl)) lines.push(`${pad}\t${decl[0]}: ${decl[1]}`);
		} else if (node.name === "media" || node.name === "supports" || node.name === "container") {
			if (!top) throw new Error(`Nested @${node.name} is not supported`);
			lines.push(`global css @${node.name}${node.params.startsWith("(") ? node.params : ` ${node.params}`}`);
			lines.push(...emit(node.children, indent + 1, false));
		} else if (node.name === "keyframes") {
			if (!top) throw new Error("Nested @keyframes is not supported");
			lines.push(`global css @keyframes ${node.params}`);
			lines.push(...emit(node.children, indent + 1, false));
		} else {
			throw new Error(`Unsupported at-rule @${node.name}`);
		}
		if (top) lines.push("");
	}
	return lines;
}

export function cssToImba(css: string): string {
	return emit(parseCss(css), 0, true).join("\n");
}

// ---------------------------------------------------------------- files

function packageDir(name: string): string {
	return dirname(require.resolve(`${name}/package.json`));
}

/**
 * Line that starts a file's hand-written section. Everything from it to the end of the file
 * is the component's own styles: `bun run styles` keeps it and `--check` ignores it.
 */
export const LOCAL_MARKER = "# ==== Local styles";

/** Splits a .styles.imba file into its generated Spectrum part and its local section ("" if none). */
export function splitLocal(file: string): { generated: string; local: string } {
	const at = file.indexOf(`\n${LOCAL_MARKER}`);
	if (at < 0) return { generated: file, local: "" };
	return { generated: file.slice(0, at + 1).replace(/\n+$/, "\n"), local: file.slice(at + 1) };
}

// ---------------------------------------------------------------- tokens

/**
 * Name prefixes of the tokens that belong to one Spectrum component (--spectrum-table-…,
 * --spectrum-slider-…). They're about a quarter of all tokens. Those of components simba
 * doesn't have are left out of tokens.styles.imba; the rest (colors, type, spacing, sizes,
 * …) are always kept, so an app's own CSS can use them. When a component's styles start
 * using its tokens, `bun run styles` brings them back.
 */
export const COMPONENT_TOKEN_PREFIXES = [
	"accordion",
	"action-bar",
	"action-button",
	"action-group",
	"alert-banner",
	"alert-dialog",
	"assestcard",
	"assetcard",
	"assetlist",
	"avatar",
	"badge",
	"breadcrumbs",
	"button",
	"calendar",
	"card",
	"checkbox",
	"coach-indicator",
	"coach-mark",
	"coachmark",
	"colorloupe",
	"colorwheel",
	"combo-box",
	"contextual-help",
	"datepicker",
	"dial",
	"dialog",
	"divider",
	"drop-zone",
	"dropindicator",
	"floating-action-button",
	"help-text",
	"illustrated-message",
	"logic-button",
	"menu-item",
	"meter",
	"pagination",
	"picker",
	"popover",
	"progress-bar",
	"progress-circle",
	"radio-button",
	"rating",
	"search-field",
	"side-navigation",
	"slider",
	"status-light",
	"steplist",
	"swatch",
	"switch",
	"tab-item",
	"table",
	"tag",
	"thumbnail",
	"toast",
	"tooltip",
	"tray",
	"treeview",
	"well",
];

const TOKEN_REF = /--spectrum-([a-z0-9-]+)/g;

function isComponentToken(name: string): boolean {
	return COMPONENT_TOKEN_PREFIXES.some((prefix) => name === prefix || name.startsWith(`${prefix}-`));
}

function filesUnder(dir: string): string[] {
	return readdirSync(dir, { recursive: true, encoding: "utf8" }).map((file) => join(dir, file));
}

/** Every --spectrum-* name the library uses outside the tokens file: Spectrum's styles and its own. */
function tokensInUse(tokensOut: string): Set<string> {
	const used = new Set<string>();
	const add = (text: string) => {
		for (const [, name] of text.matchAll(TOKEN_REF)) used.add(name!);
	};
	for (const source of SOURCES) if (!source.tokens) add(generate(source));
	for (const file of filesUnder(join(root, "src"))) {
		if (file === join(root, tokensOut) || !/\.(imba|ts|css)$/.test(file)) continue;
		const text = readFileSync(file, "utf8");
		// a style file's Spectrum part comes from generate() above, so it's counted as regenerated
		add(file.endsWith(".styles.imba") ? splitLocal(text).local : text);
	}
	return used;
}

/** Leaves out the declarations of component tokens nothing uses, directly or through another token. */
function trimTokens(imba: string, tokensOut: string): string {
	const DECL = /^\t--spectrum-([a-z0-9-]+): (.*)$/;
	const refs = new Map<string, Set<string>>();
	for (const line of imba.split("\n")) {
		const [, token, value] = DECL.exec(line) ?? [];
		if (!token || value === undefined) continue;
		const set = refs.get(token) ?? new Set<string>();
		for (const [, name] of value.matchAll(TOKEN_REF)) set.add(name!);
		refs.set(token, set);
	}
	// what the library uses, and every token the kept ones point to
	const keep = new Set<string>(tokensInUse(tokensOut));
	for (const name of refs.keys()) if (!isComponentToken(name)) keep.add(name);
	const queue = [...keep];
	while (queue.length) {
		for (const next of refs.get(queue.pop()!) ?? []) {
			if (!keep.has(next)) {
				keep.add(next);
				queue.push(next);
			}
		}
	}
	return imba
		.split("\n")
		.filter((line) => {
			const token = DECL.exec(line)?.[1];
			return !token || keep.has(token);
		})
		.join("\n");
}

/** The generated Spectrum part of a .styles.imba file. */
export function generate(source: StyleSource): string {
	const dir = packageDir(source.package);
	const version = JSON.parse(readFileSync(join(dir, "package.json"), "utf8")).version;
	const parts = source.files.map((file) => {
		const css = readFileSync(join(dir, file), "utf8");
		const imba = source.tokens ? trimTokens(cssToImba(css), source.out) : cssToImba(css);
		return `# ---- ${source.package}/${file}\n\n${imba}`;
	});
	return `# ${source.title}
#
# Copied from ${source.package}@${version} (${source.files.join(", ")}) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with \`bun run styles\` after
# updating the package instead of editing this part. A component's own rules go in the
# "${LOCAL_MARKER}" section at the end, if the file has one: regenerating keeps it.${
		source.tokens
			? "\n#\n# Tokens of Spectrum components simba doesn't have yet are left out (COMPONENT_TOKEN_PREFIXES\n# in tools/spectrum-to-imba.ts); `bun run styles` adds them once a component uses them."
			: ""
	}
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

${parts.join("\n")}`.replace(/\n+$/, "\n");
}

if (import.meta.main) {
	const check = process.argv.includes("--check");
	let stale = 0;
	for (const source of SOURCES) {
		const path = join(root, source.out);
		let current = "";
		try {
			current = readFileSync(path, "utf8");
		} catch {}
		const { generated, local } = splitLocal(current);
		const spectrum = generate(source);
		if (generated === spectrum) continue;
		const next = local ? `${spectrum}\n${local}` : spectrum;
		if (check) {
			stale++;
			console.error(`${relative(root, path)} is out of date — run \`bun run styles\``);
		} else {
			writeFileSync(path, next);
			console.log(`wrote ${relative(root, path)} (${Math.round(next.length / 1024)} KB)`);
		}
	}
	if (stale) process.exit(1);
	if (check) console.log("spectrum styles: up to date");
}
