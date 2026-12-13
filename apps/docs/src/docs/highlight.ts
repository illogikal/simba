/**
 * A small syntax highlighter for the docs' code samples (CodeBlock): Imba, TypeScript /
 * JavaScript, HTML, CSS, TOML, YAML, .npmrc and shell. No dependencies, and lossless: the
 * tokens' text joined back together is exactly the input, so copying stays exact.
 *
 *   highlight("const x = 1", "ts") → [{ text: "const", kind: "keyword" }, { text: " " }, …]
 *
 * It colors what helps reading a snippet (keywords, strings, comments, tags, attributes,
 * numbers, names being called), not a full grammar: the code editor uses Imba's own
 * grammar through Monaco. A rule list per language is tried in order at each position;
 * the first match wins, and text no rule matches is plain.
 */

export type TokenKind =
	| "comment"
	| "string"
	| "keyword"
	| "number"
	| "tag"
	| "attribute"
	| "property"
	| "function"
	| "type"
	| "punctuation";

export interface Token {
	text: string;
	kind?: TokenKind;
}

export type Language = "imba" | "ts" | "html" | "css" | "toml" | "yaml" | "ini" | "shell" | "text";

type Rule = [RegExp, TokenKind | ((match: RegExpExecArray, state: State) => TokenKind | undefined)];

interface State {
	/** inside a `<tag …>` of Imba or HTML, until its `>` */
	inTag: boolean;
}

/** A tag starts (`<Button`): what follows up to its `>` are attributes. */
function openTag(_match: RegExpExecArray, state: State): TokenKind {
	state.inTag = true;
	return "tag";
}

/** The `>` (or `/>`) that ends a tag; elsewhere `>` is plain (a comparison). */
function closeTag(_match: RegExpExecArray, state: State): TokenKind | undefined {
	if (!state.inTag) return undefined;
	state.inTag = false;
	return "tag";
}

const words = (list: string) => new RegExp(`(?:${list.split(" ").join("|")})(?![\\w$-])`, "y");

const IMBA_KEYWORDS = words(
	"import from export default tag def prop attr get set const let var if elif else unless for in of own return await yes no true false null undefined new do css global extend class static try catch finally while until break continue and or not isa typeof delete throw self super",
);
const TS_KEYWORDS = words(
	"import from export default const let var function return await async if else for of in new class extends static try catch finally throw while break continue typeof instanceof true false null undefined void as type interface this super",
);

const STRINGS: Rule[] = [
	[/"""[\s\S]*?(?:"""|$)/y, "string"],
	[/'(?:[^'\\\n]|\\.)*'?/y, "string"],
	[/"(?:[^"\\\n]|\\.)*"?/y, "string"],
];
const NUMBER: Rule = [/-?\b\d+(?:\.\d+)?(?:px|ms|s|%|em|rem)?\b/y, "number"];

const RULES: Record<Exclude<Language, "text">, Rule[]> = {
	imba: [
		// a comment is # followed by a space (or the end of the line); #name is a private field
		[/#(?=\s|$)[^\n]*/y, "comment"],
		...STRINGS,
		// <Tag, </Tag, <self: a tag opens; > closes it
		[/<\/?(?=[A-Za-z$])[\w$.-]+/y, openTag],
		[/\/?>/y, closeTag],
		// inside a tag: name= and bare flags are attributes, @click handlers too
		[/@[\w.-]+/y, (_, s) => (s.inTag ? "attribute" : "keyword")],
		[/[A-Za-z_$][\w$-]*(?=\s*=(?!=))/y, (_, s) => (s.inTag ? "attribute" : undefined)],
		[IMBA_KEYWORDS, "keyword"],
		// a bare flag (`<Button disabled>`); a name right after = or . is a value
		[/(?<![=.$\w])[A-Za-z_][\w-]*(?=[\s>[])/y, (_, s) => (s.inTag ? "attribute" : undefined)],
		[/[A-Za-z_$][\w$]*(?=[!(])/y, "function"],
		[/[A-Za-z_$][\w$-]*(?=:\s)/y, "property"],
		[/[A-Z][\w$]*/y, "type"],
		[/--[\w-]+/y, "property"],
		NUMBER,
	],
	ts: [
		[/\/\/[^\n]*/y, "comment"],
		[/\/\*[\s\S]*?(?:\*\/|$)/y, "comment"],
		[/`(?:[^`\\]|\\.)*`?/y, "string"],
		...STRINGS.slice(1),
		[TS_KEYWORDS, "keyword"],
		[/[A-Za-z_$][\w$]*(?=\s*\()/y, "function"],
		[/[A-Za-z_$][\w$]*(?=\s*:)/y, "property"],
		[/[A-Z][\w$]*/y, "type"],
		NUMBER,
	],
	html: [
		[/<!--[\s\S]*?(?:-->|$)/y, "comment"],
		[/<!doctype[^>]*>/iy, "keyword"],
		[/<\/?[A-Za-z][\w-]*/y, openTag],
		[/\/?>/y, closeTag],
		[/[A-Za-z_:][\w:.-]*(?=\s*=|\s|\/?>)/y, (_, s) => (s.inTag ? "attribute" : undefined)],
		...STRINGS.slice(1),
	],
	css: [
		[/\/\*[\s\S]*?(?:\*\/|$)/y, "comment"],
		...STRINGS.slice(1),
		// a custom property is the thing to see in a theme file, so it gets its own colour
		[/--[\w-]+(?=\s*:)/y, "property"],
		[/[a-z-]+(?=\s*:)/y, "property"],
		[/@[a-z-]+/y, "keyword"],
		[/var(?=\s*\()/y, "function"],
		// a custom property used as a value: var(--x)
		[/--[\w-]+/y, "property"],
		[/#[0-9a-fA-F]{3,8}\b/y, "number"],
		// a selector: what stands before a { on its own line
		[/[.#:][\w-]+/y, "type"],
		NUMBER,
	],
	toml: [
		[/#[^\n]*/y, "comment"],
		[/^\s*\[[^\]\n]*\]/my, "type"],
		[/"[^"\n]*"(?=\s*=)/y, "property"],
		...STRINGS.slice(1),
		[/[A-Za-z_][\w.-]*(?=\s*=)/y, "property"],
		[words("true false"), "keyword"],
		NUMBER,
	],
	yaml: [
		[/#[^\n]*/y, "comment"],
		...STRINGS.slice(1),
		[/[A-Za-z_$][\w$.-]*(?=:(?:\s|$))/y, "property"],
		[words("true false null yes no"), "keyword"],
		NUMBER,
	],
	ini: [
		[/[#;][^\n]*/y, "comment"],
		[/[^\s=]+(?==)/y, "property"],
		[/\$\{[\w]+\}/y, "keyword"],
	],
	shell: [
		[/#[^\n]*/y, "comment"],
		...STRINGS.slice(1),
		// the command: the first word of a line, or after a pipe / && / ;
		[/(?:^|(?<=[|&;]\s*))[A-Za-z_./-][\w./-]*/my, "function"],
		[/(?<=\s)--?[\w-]+/y, "keyword"],
		[/\$\{?\w+\}?/y, "keyword"],
	],
};

/** The language of a CodeBlock from its title: a file name, or "Terminal". */
export function languageFor(title = ""): Language {
	const name = title.trim().toLowerCase();
	if (name === "terminal" || name.endsWith(".sh")) return "shell";
	if (name.endsWith(".imba")) return "imba";
	if (/\.(ts|tsx|js|jsx|mjs|cjs|json)$/.test(name)) return "ts";
	if (/\.(html|vue|svelte)$/.test(name)) return "html";
	if (name.endsWith(".css")) return "css";
	if (name.endsWith(".toml")) return "toml";
	if (/\.ya?ml$/.test(name) || name === ".yarnrc.yml") return "yaml";
	if (name === ".npmrc" || name.endsWith(".ini")) return "ini";
	return "text";
}

/**
 * The code split into tokens; joined back together they are exactly `code`.
 *
 * A language with no rules here — "text", or anything a caller passes that this file doesn't
 * know — comes back as one plain token. Highlighting is a nicety; a snippet in an unknown
 * language should still be shown, not throw.
 */
export function highlight(code: string, language: Language | string): Token[] {
	const rules = RULES[language as Exclude<Language, "text">];
	if (!rules) return [{ text: code }];
	const state: State = { inTag: false };
	const tokens: Token[] = [];
	let plain = "";
	let i = 0;
	const push = (text: string, kind?: TokenKind) => {
		if (!kind) {
			plain += text;
			return;
		}
		if (plain) tokens.push({ text: plain });
		plain = "";
		tokens.push({ text, kind });
	};

	outer: while (i < code.length) {
		for (const [pattern, kind] of rules) {
			pattern.lastIndex = i;
			const match = pattern.exec(code);
			if (!match || match[0] === "") continue;
			const resolved = typeof kind === "function" ? kind(match, state) : kind;
			if (resolved === undefined && typeof kind === "function" && !/\/?>/.test(match[0])) {
				// a contextual rule that doesn't apply here: try the next rule
				continue;
			}
			push(match[0], resolved);
			i += match[0].length;
			continue outer;
		}
		// no rule here: one plain character (a whole word at once, so `xy-` keywords don't match inside names)
		const word = /[\w$]+|[\s\S]/y;
		word.lastIndex = i;
		const text = word.exec(code)![0];
		push(text);
		i += text.length;
	}
	if (plain) tokens.push({ text: plain });
	return tokens;
}
