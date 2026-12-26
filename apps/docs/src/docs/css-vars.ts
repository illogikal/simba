/**
 * Collects the Spectrum CSS variables the page actually loaded (from document.styleSheets),
 * classifies them, and filters them for the CSS variables page.
 */

// `referenceOf` and `referenceChain` live in the library: the color field needs them too, and
// two copies of a var() parser is one more than anybody can keep correct.
import { referenceChain, referenceOf } from "simba/css-vars";
import { componentsUsing } from "./component-usage";

export { referenceChain, referenceOf };

export type VarKind = "color" | "size" | "duration" | "opacity" | "font" | "other";

export interface CssVar {
	name: string;
	/** where it is declared: global, light, dark, medium, large, express … */
	group: string;
	/** as written in the stylesheet, e.g. "var(--spectrum-gray-800)" */
	raw: string;
}

/** Where a variable is defined; labels: t("variables.groups.<value>") */
export const GROUPS: { value: string }[] = [
	{ value: "global" },
	{ value: "light" },
	{ value: "dark" },
	{ value: "medium" },
	{ value: "large" },
];

/** Labels: t("variables.kinds.<value>") */
export const KINDS: { value: VarKind }[] = [
	{ value: "color" },
	{ value: "size" },
	{ value: "duration" },
	{ value: "opacity" },
	{ value: "font" },
	{ value: "other" },
];

/** ".spectrum--dark:not(._0)" → "dark"; ".spectrum" → "global"; anything else → null */
export function groupOf(selector: string): string | null {
	const clean = selector.replace(/:not\(\._0\)/g, "").trim();
	if (clean === ".spectrum" || clean === ":root") return "global";
	const match = /^\.spectrum--(light|dark|medium|large)$/.exec(clean);
	return match ? match[1]! : null;
}

export interface RuleLike {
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

export interface VarFilter {
	search: string;
	kinds: VarKind[];
	group: string;
	onlyReferences: boolean;
	/**
	 * Only the variables that resolve to a value rather than to another variable — the base of a
	 * chain, such as `--spectrum-border-width-100: 1px`, as against the component token that
	 * points at it. The exact inverse of `onlyReferences`, and setting both leaves nothing: a
	 * variable cannot be both an alias and the thing aliased.
	 *
	 * This is the useful end of the chain for theming. Changing a root changes everything built on
	 * it; changing an alias changes one component, and only until something re-points it.
	 */
	onlyRoots?: boolean;
	/**
	 * Only the variables a given component reads, by the id `componentsUsing` reports (`button`,
	 * `combo-box`). Empty means every variable, whatever reads it.
	 */
	usedBy?: string;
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
		if (filter.onlyReferences && !referenceOf(v.raw)) return false;
		if (filter.onlyRoots && referenceOf(v.raw)) return false;
		if (filter.usedBy && !componentsUsing(v.name).includes(filter.usedBy)) return false;
		if (!words.length) return true;
		const haystack = `${v.name} ${v.raw} ${v.resolved}`.toLowerCase();
		return words.every((w) => haystack.includes(w));
	});
}

/** Color-scale tokens (`--spectrum-blue-900`, `--spectrum-accent-color-900`), not component aliases. */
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
