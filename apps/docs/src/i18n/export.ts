/**
 * Edits made in the text studio, as something that can go back into a locale file.
 *
 * A fragment rather than a rewritten `locales/<code>.ts`, deliberately and for now. A whole-file
 * rewrite has to preserve key order, the `Messages` typing and the comments or the diff becomes
 * unreadable — which is a real piece of work, and one worth doing once the studio has been used on
 * live copy and the shape of what comes out has settled. A fragment is paste-and-merge, is obvious
 * when it is wrong, and leaves the merging to a person who can see the file.
 */

import { asMessages, type Override } from "./overrides";

/** How the fragment is written out. */
export interface FragmentOptions {
	/** The language the edits are in, named in the comment at the top. */
	locale: string;
	/** Edits whose English has changed since they were written, named so they can be re-read. */
	stale?: string[];
	/** When the export was taken, for the comment. Passed in so a test can fix it. */
	at?: Date;
}

/** A string as TypeScript source, double-quoted, with what has to be escaped escaped. */
function quoted(value: string): string {
	return JSON.stringify(value);
}

/**
 * A nested object as the lines of a TypeScript object literal, tab-indented as this repo writes
 * them, keys quoted only where they have to be.
 */
function lines(node: Record<string, unknown>, depth: number): string[] {
	const out: string[] = [];
	const pad = "\t".repeat(depth);
	for (const [key, value] of Object.entries(node)) {
		const name = /^[A-Za-z_$][\w$]*$/.test(key) ? key : quoted(key);
		if (typeof value === "string") {
			out.push(`${pad}${name}: ${quoted(value)},`);
		} else {
			out.push(`${pad}${name}: {`);
			out.push(...lines(value as Record<string, unknown>, depth + 1));
			out.push(`${pad}},`);
		}
	}
	return out;
}

/**
 * The edits for one language as a block to paste into `locales/<code>.ts`.
 *
 * Nested the way the locale files are, so the keys line up with what is already there and the
 * merge is a matter of dropping each branch in beside its neighbour. Stale edits are listed in the
 * comment rather than left out: whoever merges this should look at them, and silently dropping an
 * edit someone made is worse than handing it over with a warning attached.
 */
export function editsAsFragment(overrides: Override[], options: FragmentOptions): string {
	const { locale, stale = [], at = new Date() } = options;
	const mine = overrides.filter((o) => o.locale === locale);
	const head = [
		`// ${mine.length} ${mine.length === 1 ? "edit" : "edits"} for "${locale}", from the text studio`,
		`// taken ${at.toISOString().slice(0, 10)}`,
	];
	if (stale.length) {
		head.push(
			"//",
			`// ${stale.length} of these ${stale.length === 1 ? "was" : "were"} written against English that has`,
			"// since changed, and should be read again before being merged:",
			...stale.map((key) => `//   ${key}`),
		);
	}
	if (!mine.length) return [...head, "", "// nothing has been edited yet", ""].join("\n");
	return [...head, "", ...lines(asMessages(mine), 0), ""].join("\n");
}

/**
 * The same edits as JSON, for a tool rather than a person.
 *
 * Flat, keyed by the dotted key, because anything reading this programmatically wants to look a
 * key up rather than walk a tree to find it.
 */
export function editsAsJson(overrides: Override[], locale: string): string {
	const out: Record<string, string> = {};
	for (const o of overrides) {
		if (o.locale === locale) out[o.key] = o.value;
	}
	return `${JSON.stringify(out, null, "\t")}\n`;
}
