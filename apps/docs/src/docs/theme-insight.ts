/**
 * What a theme override actually does: which components it reaches, what a variable is built
 * from, and whether a colour you chose can be read.
 *
 * Overriding a variable rarely touches only the rules that name it. Spectrum's tokens are
 * layered — `--spectrum-accent-background-color-default: var(--spectrum-accent-color-900)` —
 * so changing one colour ripples through every variable that references it, and only then into
 * the component rules. The index below walks that graph: dependents first, component rules
 * second.
 */

import { parseRgb, type RuleLike } from "./css-vars";

/** component id → the classes its rules use (`button` → .spectrum-Button, .spectrum-Button-host) */
export function classesFor(id: string): string[] {
	const pascal = id
		.split("-")
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join("");
	// A probe element carries every class a component's rules might be written against: the
	// Spectrum class, the host class a component keeps when it wraps a Spectrum element, and —
	// until the renaming sweep reaches it — the old `isn-` one.
	return [`.spectrum-${pascal}`, `.spectrum-${pascal}-host`, `.isn-${pascal}`];
}

/** Which variables each variable is defined in terms of, as the stylesheets declare them. */
export function dependentsIndex(rawByName: Map<string, string>): Map<string, Set<string>> {
	const dependents = new Map<string, Set<string>>();
	for (const [name, raw] of rawByName) {
		// a value can name more than one variable: var(--a, var(--b))
		for (const [, referenced] of raw.matchAll(/var\(\s*(--[\w-]+)/g)) {
			if (!dependents.has(referenced!)) dependents.set(referenced!, new Set());
			dependents.get(referenced!)!.add(name);
		}
	}
	return dependents;
}

/** `name` and everything that resolves through it, however many steps away. */
export function withDependents(name: string, dependents: Map<string, Set<string>>): string[] {
	const seen = new Set([name]);
	const queue = [name];
	while (queue.length) {
		for (const next of dependents.get(queue.shift()!) ?? []) {
			if (seen.has(next)) continue;
			seen.add(next);
			queue.push(next);
		}
	}
	return [...seen];
}

/**
 * Which components' rules read each variable, from the stylesheets the page loaded. One pass
 * over every rule, because there are thousands of variables and doing it per variable is slow.
 */
export function usageIndex(
	sheets: ArrayLike<{ cssRules?: ArrayLike<RuleLike> }>,
	componentIds: string[],
): Map<string, Set<string>> {
	const classes = componentIds.map((id) => [id, classesFor(id)] as const);
	const usage = new Map<string, Set<string>>();
	const visit = (rules: ArrayLike<RuleLike> | undefined) => {
		for (const rule of Array.from(rules ?? [])) {
			if (rule.cssRules) visit(rule.cssRules);
			if (!rule.selectorText || !rule.style) continue;
			const ids = classes.filter(([, names]) => names.some((c) => rule.selectorText!.includes(c)));
			if (!ids.length) continue;
			for (let i = 0; i < rule.style.length; i++) {
				const value = rule.style.getPropertyValue(rule.style[i]!);
				for (const [, name] of value.matchAll(/var\(\s*(--[\w-]+)/g)) {
					if (!usage.has(name!)) usage.set(name!, new Set());
					for (const [id] of ids) usage.get(name!)!.add(id);
				}
			}
		}
	};
	for (let i = 0; i < sheets.length; i++) visit(sheets[i]!.cssRules);
	return usage;
}

/** The components an override of `name` reaches, through every variable that resolves to it. */
export function componentsAffected(
	name: string,
	usage: Map<string, Set<string>>,
	dependents: Map<string, Set<string>>,
): string[] {
	const ids = new Set<string>();
	for (const variable of withDependents(name, dependents)) {
		for (const id of usage.get(variable) ?? []) ids.add(id);
	}
	return [...ids].sort();
}

/** Relative luminance, as WCAG defines it. */
function luminance([r, g, b]: [number, number, number]): number {
	const channel = (value: number) => {
		const v = value / 255;
		return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
	};
	return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** The WCAG contrast ratio between two resolved colours, 1–21; null if either can't be read. */
export function contrastRatio(a: string, b: string): number | null {
	const first = parseRgb(a);
	const second = parseRgb(b);
	if (!first || !second) return null;
	const light = luminance([first[0], first[1], first[2]]);
	const dark = luminance([second[0], second[1], second[2]]);
	const [hi, lo] = light > dark ? [light, dark] : [dark, light];
	return (hi + 0.05) / (lo + 0.05);
}

export type ContrastLevel = "AAA" | "AA" | "AA-large" | "fail";

/** What a ratio passes for body text (and, at "AA-large", for large text only). */
export function contrastLevel(ratio: number): ContrastLevel {
	if (ratio >= 7) return "AAA";
	if (ratio >= 4.5) return "AA";
	if (ratio >= 3) return "AA-large";
	return "fail";
}
