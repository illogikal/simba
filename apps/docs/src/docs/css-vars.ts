/**
 * Collects the Spectrum CSS variables the page actually loaded (from document.styleSheets),
 * classifies them, and filters them for the CSS variables page.
 */

export type VarKind = "color" | "size" | "duration" | "opacity" | "font" | "other";

export interface CssVar {
	name: string;
	/** where it is declared: global, light, dark, medium, large, express … */
	group: string;
	/** as written in the stylesheet, e.g. "var(--spectrum-gray-800)" */
	raw: string;
}

export const GROUPS: { value: string; label: string }[] = [
	{ value: "global", label: "Global" },
	{ value: "light", label: "Light" },
	{ value: "dark", label: "Dark" },
	{ value: "medium", label: "Medium scale" },
	{ value: "large", label: "Large scale" },
];

export const KINDS: { value: VarKind; label: string }[] = [
	{ value: "color", label: "Colors" },
	{ value: "size", label: "Sizes" },
	{ value: "duration", label: "Durations" },
	{ value: "opacity", label: "Opacities" },
	{ value: "font", label: "Fonts" },
	{ value: "other", label: "Other" },
];

/** ".spectrum--dark:not(._0)" → "dark"; ".spectrum" → "global"; anything else → null */
export function groupOf(selector: string): string | null {
	const clean = selector.replace(/:not\(\._0\)/g, "").trim();
	if (clean === ".spectrum" || clean === ":root") return "global";
	const match = /^\.spectrum--(light|dark|medium|large)$/.exec(clean);
	return match ? match[1]! : null;
}

interface RuleLike {
	selectorText?: string;
	style?: { length: number; [index: number]: string; getPropertyValue(name: string): string };
	cssRules?: ArrayLike<RuleLike>;
}

/** Every `--spectrum-*` variable declared on the theme selectors, in stylesheet order. */
export function collectVariables(
	sheets: ArrayLike<{ cssRules?: ArrayLike<RuleLike> }>,
	prefix = "--spectrum-",
): CssVar[] {
	const seen = new Map<string, CssVar>();
	const visit = (rules: ArrayLike<RuleLike> | undefined) => {
		for (const rule of Array.from(rules ?? [])) {
			if (rule.cssRules && !rule.selectorText) visit(rule.cssRules);
			if (!rule.selectorText || !rule.style) continue;
			for (const selector of rule.selectorText.split(",")) {
				const group = groupOf(selector);
				if (!group) continue;
				for (let i = 0; i < rule.style.length; i++) {
					const name = rule.style[i]!;
					if (!name.startsWith(prefix)) continue;
					seen.set(`${group}|${name}`, { name, group, raw: rule.style.getPropertyValue(name).trim() });
				}
			}
		}
	};
	for (const sheet of Array.from(sheets)) {
		try {
			visit(sheet.cssRules);
		} catch {
			// cross-origin stylesheets can't be read
		}
	}
	// groups in GROUPS order (the tokens file declares dark before light); stylesheet order within a group
	const order = GROUPS.map((g) => g.value);
	return [...seen.values()].sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group));
}

const COLOR = /^(#[0-9a-f]{3,8}|(rgb|hsl|hwb|lab|lch|oklab|oklch|color)a?\(.*\)|transparent|currentcolor)$/i;
const SIZE = /^-?\d*\.?\d+(px|rem|em|%|vw|vh|ch|ex)$/i;
const DURATION = /^-?\d*\.?\d+m?s$/i;

/** What a variable holds, judged by its name and its resolved value. */
export function kindOf(name: string, resolved: string): VarKind {
	const value = resolved.trim();
	if (
		/font-(family|weight|style)|font-family/.test(name) ||
		(/^(normal|bold|italic|\d00)$/.test(value) && /font/.test(name))
	)
		return "font";
	if (/opacity/.test(name) && /^0?\.\d+|^[01]$/.test(value)) return "opacity";
	if (COLOR.test(value)) return "color";
	if (DURATION.test(value)) return "duration";
	if (SIZE.test(value) || value === "0") return "size";
	return "other";
}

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
		if (!next || chain.includes(next)) break;
		chain.push(next);
		current = next;
	}
	return chain;
}

export interface VarFilter {
	search: string;
	kinds: VarKind[];
	group: string;
	only_references: boolean;
}

export interface ResolvedVar extends CssVar {
	resolved: string;
	kind: VarKind;
}

export function filterVariables(vars: ResolvedVar[], filter: VarFilter): ResolvedVar[] {
	const words = filter.search.toLowerCase().split(/\s+/).filter(Boolean);
	return vars.filter((v) => {
		if (filter.group !== "all" && v.group !== filter.group) return false;
		if (filter.kinds.length && !filter.kinds.includes(v.kind)) return false;
		if (filter.only_references && !referenceOf(v.raw)) return false;
		if (!words.length) return true;
		const haystack = `${v.name} ${v.raw} ${v.resolved}`.toLowerCase();
		return words.every((w) => haystack.includes(w));
	});
}

/** Colour-scale tokens (`--spectrum-blue-900`, `--spectrum-accent-color-900`), not component aliases. */
export function isScaleColorToken(name: string): boolean {
	return /^--spectrum-[a-z]+(-color)?-\d{2,4}$/.test(name);
}

/** Parses a computed color ("rgb(1 2 3)", "rgba(1, 2, 3, 0.5)") into 0–255 channels. */
export function parseRgb(color: string): [number, number, number, number] | null {
	const match = /^rgba?\(([^)]+)\)$/.exec(color.trim());
	if (!match) return null;
	const parts = match[1]!
		.split(/[\s,/]+/)
		.filter(Boolean)
		.map(Number);
	if (parts.length < 3 || parts.some((n) => Number.isNaN(n))) return null;
	return [parts[0]!, parts[1]!, parts[2]!, parts[3] ?? 1];
}
