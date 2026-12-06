/**
 * Reads the snippet back from the Code tab's editor, so editing the code updates the
 * preview and the options form. It understands what `generateCode` writes:
 *
 *   <Button variant='accent' size="L" disabled pending=no [--mod-button-height:40px]> "Save"
 *
 * - literal values only: strings, yes/no/true/false, numbers, and bare flags (= yes)
 * - one `[...]` style block of `--custom-property:value` pairs
 * - the text after `>` on the same line becomes the content prop
 *
 * Attributes that are left out get their default value, so the code is the whole state.
 */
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

export function parseCode(spec: DocSpec, code: string): ParseResult {
	const values = defaults(spec);
	const mods: Record<string, string> = {};
	const errors: Issue[] = [];
	const warnings: Issue[] = [];
	const result = () => ({ ok: errors.length === 0, values, mods, errors, warnings });

	const tagMatch = new RegExp(`<${spec.tag}(?=[\\s>\\[])`).exec(code);
	if (!tagMatch) {
		errors.push({ line: 1, message: `No <${spec.tag}> tag found` });
		return result();
	}

	const seen = new Set<string>();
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
				errors.push({ line: lineAt(code, i), message: "Unclosed [ style block" });
				return result();
			}
			Object.assign(mods, parseStyle(code.slice(i + 1, end - 1)));
			i = end;
			continue;
		}

		NAME.lastIndex = i;
		const nameMatch = NAME.exec(code);
		if (!nameMatch) {
			errors.push({ line: lineAt(code, i), message: `Unexpected "${ch}"` });
			return result();
		}
		const name = nameMatch[0];
		const line = lineAt(code, i);
		i = NAME.lastIndex;

		let raw: unknown = true;
		let j = i;
		while (code[j] === " " || code[j] === "\t") j++;
		if (code[j] === "=") {
			j++;
			while (code[j] === " " || code[j] === "\t") j++;
			const v = code[j];
			if (v === "'" || v === '"') {
				const quoted = readQuoted(code, j);
				if (!quoted) {
					errors.push({ line, message: `Unclosed string for ${name}` });
					return result();
				}
				raw = quoted.value;
				i = quoted.end;
			} else if (v === "{" || v === "(") {
				const end = readBalanced(code, j, v, v === "{" ? "}" : ")");
				errors.push({ line, message: `${name}: only literal values can be edited here` });
				i = end < 0 ? code.length : end;
				continue;
			} else {
				const token = /[^\s>[]+/y;
				token.lastIndex = j;
				const m = token.exec(code);
				const text = m ? m[0] : "";
				i = token.lastIndex || j;
				if (/^(yes|no|true|false)$/.test(text)) raw = text === "yes" || text === "true";
				else if (/^-?\d+(\.\d+)?$/.test(text)) raw = Number(text);
				else {
					errors.push({ line, message: `${name}: only literal values can be edited here` });
					continue;
				}
			}
		}

		const prop = spec.props[name];
		if (!prop || prop.content) {
			warnings.push({ line, message: `Unknown attribute "${name}" is ignored` });
			continue;
		}
		if (seen.has(name)) warnings.push({ line, message: `"${name}" is set twice; the last one wins` });
		seen.add(name);
		const coerced = coerce(prop, raw);
		if (coerced.ok) values[name] = coerced.value;
		else errors.push({ line, message: `${name}: ${coerced.reason}` });
	}

	if (!closed) {
		errors.push({ line: lineAt(code, i), message: `<${spec.tag}> is missing its closing >` });
		return result();
	}

	const content = contentProp(spec);
	if (content) {
		const rest = code.slice(i).split("\n")[0]!.trim();
		if (rest === "") values[content] = "";
		else if (rest[0] === "'" || rest[0] === '"') {
			const quoted = readQuoted(rest, 0);
			if (quoted) values[content] = quoted.value;
			else errors.push({ line: lineAt(code, i), message: "Unclosed string after >" });
		} else {
			errors.push({ line: lineAt(code, i), message: "Content after > must be a quoted string" });
		}
	}

	return result();
}
