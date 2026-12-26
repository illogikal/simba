/**
 * Reads the snippet back from the Code tab's editor, so editing the code updates the
 * preview and the options form. It understands what `generateCode` writes:
 *
 *   const button = createButtonStore({ variant: 'accent', size: 'L', label: 'Save' })
 *   <Button store=button [--mod-button-height:40px]>
 *
 * and, written by hand, attributes and text content on the tag:
 *
 *   <Button variant='accent' disabled [--mod-button-height:40px]> "Save"
 *
 * - literal values only: strings, yes/no/true/false, numbers, null, and bare flags (= yes)
 * - one `[...]` style block of `--custom-property:value` pairs on the tag
 * - what is left out keeps the store's default, so the code is the whole state
 */
import { t } from "../i18n/index";
import { coerce, contentProp, type DocSpec, defaults, type PropValue } from "./spec";

export interface Issue {
	line: number;
	message: string;
}

export interface ParseResult {
	ok: boolean;
	values: Record<string, PropValue>;
	mods: Record<string, string>;
	errors: Issue[];
	warnings: Issue[];
}

const NAME = /[A-Za-z_][\w-]*/y;

function lineAt(code: string, index: number): number {
	let line = 1;
	for (let i = 0; i < index && i < code.length; i++) if (code[i] === "\n") line++;
	return line;
}

function readQuoted(code: string, start: number): { value: string; end: number } | null {
	const q = code[start];
	let value = "";
	for (let i = start + 1; i < code.length; i++) {
		const ch = code[i]!;
		if (ch === "\\" && i + 1 < code.length) {
			const next = code[++i]!;
			value += next === "n" ? "\n" : next === "t" ? "\t" : next;
			continue;
		}
		if (ch === q) return { value, end: i + 1 };
		if (ch === "\n") return null;
		value += ch;
	}
	return null;
}

function readBalanced(code: string, start: number, open: string, close: string): number {
	let depth = 0;
	for (let i = start; i < code.length; i++) {
		if (code[i] === open) depth++;
		else if (code[i] === close && --depth === 0) return i + 1;
	}
	return -1;
}

export function parseStyle(block: string): Record<string, string> {
	const mods: Record<string, string> = {};
	const pattern = /(--[\w-]+)\s*:\s*([\s\S]*?)(?=\s+--[\w-]+\s*:|$)/g;
	for (const match of block.trim().matchAll(pattern)) mods[match[1]!] = match[2]!.trim();
	return mods;
}

type ValueRead = { raw: unknown; end: number } | { error: string; end: number };

/** A literal value at `j`: a quoted string, yes/no/true/false, a number or null. */
function readValue(code: string, j: number, stop: RegExp): ValueRead {
	const v = code[j];
	if (v === "'" || v === '"') {
		const quoted = readQuoted(code, j);
		return quoted ? { raw: quoted.value, end: quoted.end } : { error: t("parse.unclosedString"), end: code.length };
	}
	if (v === "{" || v === "(" || v === "[") {
		const end = readBalanced(code, j, v, v === "{" ? "}" : v === "(" ? ")" : "]");
		return { error: t("parse.literalOnly"), end: end < 0 ? code.length : end };
	}
	stop.lastIndex = j;
	const m = stop.exec(code);
	const text = m ? m[0] : "";
	const end = stop.lastIndex || j + 1;
	if (/^(yes|no|true|false)$/.test(text)) return { raw: text === "yes" || text === "true", end };
	if (text === "null") return { raw: null, end };
	if (/^-?\d+(\.\d+)?$/.test(text)) return { raw: Number(text), end };
	return { error: t("parse.literalOnly"), end };
}

export function parseCode(spec: DocSpec, code: string): ParseResult {
	const values = defaults(spec);
	const mods: Record<string, string> = {};
	const errors: Issue[] = [];
	const warnings: Issue[] = [];
	const result = () => ({ ok: errors.length === 0, values, mods, errors, warnings });
	const seen = new Set<string>();

	function apply(name: string, raw: unknown, line: number) {
		const prop = spec.props[name];
		if (!prop) {
			warnings.push({ line, message: t("parse.unknown", { name }) });
			return;
		}
		if (seen.has(name)) warnings.push({ line, message: t("parse.twice", { name }) });
		seen.add(name);
		const coerced = coerce(prop, raw);
		if (coerced.ok) values[name] = coerced.value;
		else errors.push({ line, message: `${name}: ${coerced.reason}` });
	}

	// 1. the store: createButtonStore! or createButtonStore({ key: value, … })
	// the call, not the name in the import line
	const factory = new RegExp(`create${spec.tag}Store(?=[(!])`).exec(code);
	if (factory) {
		const i = factory.index + factory[0].length;
		if (code[i] === "(") {
			const end = readBalanced(code, i, "(", ")");
			if (end < 0) {
				errors.push({ line: lineAt(code, i), message: t("parse.unclosedCall", { tag: spec.tag }) });
				return result();
			}
			let k = i + 1;
			while (/\s/.test(code[k] ?? "")) k++;
			let close = end - 1;
			if (code[k] === "{") {
				const braceEnd = readBalanced(code, k, "{", "}");
				if (braceEnd < 0 || braceEnd > close) {
					errors.push({ line: lineAt(code, k), message: t("parse.unclosedValues") });
					return result();
				}
				k++;
				close = braceEnd - 1;
			}
			while (k < close) {
				const ch = code[k]!;
				if (/[\s,]/.test(ch)) {
					k++;
					continue;
				}
				NAME.lastIndex = k;
				const nameMatch = NAME.exec(code);
				const line = lineAt(code, k);
				if (!nameMatch) {
					errors.push({ line, message: t("parse.unexpectedInValues", { char: ch }) });
					return result();
				}
				k = NAME.lastIndex;
				while (code[k] === " " || code[k] === "\t") k++;
				if (code[k] !== ":") {
					errors.push({ line, message: t("parse.expectedPair", { name: nameMatch[0] }) });
					return result();
				}
				k++;
				while (code[k] === " " || code[k] === "\t") k++;
				const read = readValue(code, k, /[^\s,})]+/y);
				k = read.end;
				if ("error" in read) errors.push({ line, message: `${nameMatch[0]}: ${read.error}` });
				else apply(nameMatch[0], read.raw, line);
			}
		}
	}

	// the attributes the sample's binding hangs on the tag, other than event handlers
	const bindingNames = new Set(
		[...(spec.binding?.attribute ?? "").matchAll(/(?:^|\s)([A-Za-z][\w-]*)=/g)].map((m) => m[1]!),
	);

	// 2. the tag: its style block, and attributes or text content written by hand
	const tagMatch = new RegExp(`<${spec.tag}(?=[\\s>\\[])`).exec(code);
	if (!tagMatch) {
		errors.push({ line: 1, message: t("parse.noTag", { tag: spec.tag }) });
		return result();
	}

	let i = tagMatch.index + tagMatch[0].length;
	let closed = false;
	while (i < code.length) {
		const ch = code[i]!;
		if (/\s/.test(ch)) {
			i++;
			continue;
		}
		if (ch === ">") {
			closed = true;
			i++;
			break;
		}
		if (ch === "[") {
			const end = readBalanced(code, i, "[", "]");
			if (end < 0) {
				errors.push({ line: lineAt(code, i), message: t("parse.unclosedStyle") });
				return result();
			}
			Object.assign(mods, parseStyle(code.slice(i + 1, end - 1)));
			i = end;
			continue;
		}

		// an event handler is not a prop: the generated sample hangs one on a component that
		// hands its value back (`@change=(do remember($1.detail.checked))`), and a page may
		// write its own. Read past it and keep going.
		if (ch === "@") {
			let k = i + 1;
			while (/[\w.-]/.test(code[k] ?? "")) k++;
			while (code[k] === " " || code[k] === "\t") k++;
			if (code[k] === "=") {
				k++;
				while (code[k] === " " || code[k] === "\t") k++;
				if (code[k] === "(") {
					const end = readBalanced(code, k, "(", ")");
					if (end < 0) {
						errors.push({ line: lineAt(code, k), message: t("parse.unclosedHandler") });
						return result();
					}
					k = end;
				} else while (k < code.length && !/[\s>]/.test(code[k] ?? "")) k++;
			}
			i = k;
			continue;
		}

		NAME.lastIndex = i;
		const nameMatch = NAME.exec(code);
		if (!nameMatch) {
			errors.push({ line: lineAt(code, i), message: t("parse.unexpected", { char: ch }) });
			return result();
		}
		const name = nameMatch[0];
		const line = lineAt(code, i);
		i = NAME.lastIndex;

		let j = i;
		while (code[j] === " " || code[j] === "\t") j++;
		if (code[j] !== "=") {
			apply(name, true, line); // a bare flag
			continue;
		}
		j++;
		while (code[j] === " " || code[j] === "\t") j++;
		// a function handed to the tag (`onAction=(do undo!)`, Toast's): code of the page's own,
		// like an event handler, and not a value the playground holds. Read past it.
		if (/^on[A-Z]/.test(name) && code[j] === "(") {
			const end = readBalanced(code, j, "(", ")");
			if (end < 0) {
				errors.push({ line, message: t("parse.unclosedHandler") });
				return result();
			}
			i = end;
			continue;
		}
		// An attribute the sample's own binding writes (`sorts=bySize`, Table's): the page's code,
		// as a handler is, naming something defined above the tag. Read past the name or the
		// bracketed expression it is given.
		if (bindingNames.has(name)) {
			const open = code[j];
			if (open === "(" || open === "{" || open === "[") {
				const end = readBalanced(code, j, open, open === "(" ? ")" : open === "{" ? "}" : "]");
				i = end < 0 ? code.length : end;
			} else {
				const variable = /[A-Za-z_$][\w$.]*/y;
				variable.lastIndex = j;
				i = variable.exec(code) ? variable.lastIndex : j;
			}
			continue;
		}
		if (name === "store") {
			// store=button: the variable holding the store read above
			const variable = /[A-Za-z_$][\w$]*/y;
			variable.lastIndex = j;
			i = variable.exec(code) ? variable.lastIndex : j;
			continue;
		}
		const read = readValue(code, j, /[^\s>[]+/y);
		i = read.end;
		if ("error" in read) errors.push({ line, message: `${name}: ${read.error}` });
		else apply(name, read.raw, line);
	}

	if (!closed) {
		errors.push({ line: lineAt(code, i), message: t("parse.unclosedTag", { tag: spec.tag }) });
		return result();
	}

	// text after > (on the same line) is the content prop, written by hand
	const content = contentProp(spec);
	const rest = code.slice(i).split("\n")[0]!.trim();
	if (rest) {
		if (!content) warnings.push({ line: lineAt(code, i), message: t("parse.noContent", { tag: spec.tag }) });
		else if (rest[0] === "'" || rest[0] === '"') {
			const quoted = readQuoted(rest, 0);
			if (quoted) apply(content, quoted.value, lineAt(code, i));
			else errors.push({ line: lineAt(code, i), message: t("parse.unclosedContent") });
		} else {
			errors.push({ line: lineAt(code, i), message: t("parse.contentString") });
		}
	}

	return result();
}
