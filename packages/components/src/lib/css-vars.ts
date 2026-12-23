/**
 * Reading CSS custom properties back out of a page.
 *
 * A component that lets someone type `var(--spectrum-blue-900)` has to answer two questions the
 * browser will not answer directly: what color is that right now, and where does it come from.
 * The first is `getComputedStyle`, which substitutes the value and hands back a color. The
 * second it cannot do — for `--a: var(--b)` the computed value of `--a` is already `--b`'s
 * value, so the step through `--b` has been thrown away by the time anyone can ask. The only
 * place the reference survives is the stylesheet it was written in, which is why `declared`
 * exists and why it has to read the sheets itself.
 */

/** `var(--a)` → "--a"; `var(--a, 2px)` → "--a"; anything else → null */
export function referenceOf(raw: string): string | null {
	const match = /^var\(\s*(--[\w-]+)\s*(,.*)?\)$/.exec(raw.trim());
	return match ? match[1]! : null;
}

/** Follows var() references: ["--a", "--b", "--c"] for --a: var(--b), --b: var(--c), --c: 4px */
export function referenceChain(name: string, rawByName: Map<string, string>, limit = 12): string[] {
	const chain = [name];
	let current = name;
	while (chain.length < limit) {
		const raw = rawByName.get(current);
		const next = raw && referenceOf(raw);
		// a variable that points back at something already in the chain would loop forever
		if (!next || chain.includes(next)) break;
		chain.push(next);
		current = next;
	}
	return chain;
}

/**
 * The name a piece of text is asking for: `var(--a)`, `var(--a, red)` and a bare `--a` all mean
 * the same variable. Anything else is not a reference at all.
 */
export function variableNameIn(text: string | null | undefined): string | null {
	const trimmed = (text ?? "").trim();
	if (!trimmed) return null;
	const inside = referenceOf(trimmed);
	if (inside) return inside;
	return /^--[\w-]+$/.test(trimmed) ? trimmed : null;
}

interface RuleLike {
	selectorText?: string;
	style?: { length: number; [index: number]: string; getPropertyValue(name: string): string };
	cssRules?: ArrayLike<RuleLike>;
}

interface SheetLike {
	cssRules?: ArrayLike<RuleLike>;
}

interface Cached {
	/** how many sheets the page had when this was read, which is the cheap way to notice a new one */
	sheets: number;
	values: Map<string, string>;
}

const cache = new WeakMap<object, Cached>();

/**
 * Every custom property declared anywhere in the page's own stylesheets, as it was written —
 * `var(--b)` stays `var(--b)` — with later declarations winning, the way the cascade does for
 * the common case of one theme file.
 *
 * Reading every rule of every sheet is not free, so the answer is kept until the page gains or
 * loses a stylesheet. A sheet from another origin throws when its rules are touched and is
 * skipped: nothing can be read from it, and that is the browser's rule, not ours.
 */
export function declared(doc: Document | null | undefined = globalThis.document): Map<string, string> {
	if (!doc) return new Map();
	const sheets = Array.from((doc.styleSheets ?? []) as unknown as ArrayLike<SheetLike>);
	const seen = cache.get(doc);
	if (seen && seen.sheets === sheets.length) return seen.values;

	const values = new Map<string, string>();
	const visit = (rules: ArrayLike<RuleLike> | undefined) => {
		for (const rule of Array.from(rules ?? [])) {
			// a media or supports block holds rules of its own and no selector of its own
			if (rule.cssRules && !rule.selectorText) visit(rule.cssRules);
			if (!rule.style) continue;
			for (let i = 0; i < rule.style.length; i++) {
				const name = rule.style[i]!;
				if (!name.startsWith("--")) continue;
				values.set(name, rule.style.getPropertyValue(name).trim());
			}
		}
	};
	for (const sheet of sheets) {
		try {
			visit(sheet.cssRules);
		} catch {
			// another origin's sheet: not ours to read
		}
	}
	cache.set(doc, { sheets: sheets.length, values });
	return values;
}

/**
 * What a variable actually comes out as on this element. Computed rather than declared, because
 * a variable means different things in different places on the same page — which is the whole
 * point of a theme — and the element asking is the one that has to live with the answer.
 */
export function resolve(element: Element | null | undefined, name: string): string {
	if (!element || !name) return "";
	const view = element.ownerDocument?.defaultView;
	if (!view) return "";
	return view.getComputedStyle(element).getPropertyValue(name).trim();
}

/** The names on offer, in stylesheet order, optionally narrowed to the ones worth showing. */
export function names(doc?: Document | null, match = ""): string[] {
	const wanted = match
		.replace(/^var\(\s*/, "")
		.replace(/\s*\)$/, "")
		.trim()
		.toLowerCase();
	const all = Array.from(declared(doc).keys());
	if (!wanted) return all;
	return all.filter((name) => name.toLowerCase().includes(wanted));
}
