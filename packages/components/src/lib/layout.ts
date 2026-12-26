/**
 * The values the layout components (Flex, Grid, Box, …) take for their room: a gap, a padding.
 *
 * Two ways in, and both stay as written where they can:
 *
 * - **A number from Spectrum's spacing scale** — `gap='300'` — which becomes
 *   `var(--spectrum-spacing-300)`. This is what a page should reach for first: a theme that
 *   redefines the token moves every layout using it, and the steps match every other component.
 * - **Any value CSS takes for spacing** — `'1.5rem'`, `'12px 0'`, `'clamp(8px, 2vw, 24px)'`,
 *   `'var(--my-gap)'` — checked by the same rules as the spacing field (`lib/css-values`).
 *
 * The two mix within one value: `padding='300 0'` is the token on the block sides and nothing on
 * the inline ones. Anything else (a colour, `12`, a bracket left open) is refused: the store
 * keeps its default and, in development, says why.
 */
import { types } from "mobx-state-tree";
import { isLengthValue, splitValues } from "./css-values";

/** Spectrum's spacing scale, by the number in the token's name. `0` is no room at all. */
export const SPACING_TOKENS = ["0", "50", "75", "100", "200", "300", "400", "500", "600", "700", "800", "900", "1000"];

/** One part of a value as CSS: a token number becomes its variable, anything else stays as typed. */
function part(word: string): string {
	if (word === "0") return "0";
	return SPACING_TOKENS.includes(word) ? `var(--spectrum-spacing-${word})` : word;
}

/** Whether a gap or padding value is one a layout can use (see above). Empty means "leave it". */
export function isLayoutSpacing(value: unknown): boolean {
	const raw = String(value ?? "").trim();
	if (!raw) return true;
	const parts = splitValues(raw);
	if (!parts.length || parts.length > 4) return false;
	return parts.every((word) => SPACING_TOKENS.includes(word) || isLengthValue(word));
}

/** The CSS for a gap or padding value, or "" for one it can't use. */
export function layoutSpacing(value: unknown): string {
	const raw = String(value ?? "").trim();
	if (!raw || !isLayoutSpacing(raw)) return "";
	return splitValues(raw).map(part).join(" ");
}

/**
 * A size: the width at which a Grid stacks, a Container's measure, a Grid item's least width.
 * Any CSS length, or a bare number taken as pixels (`minItemWidth=240`), since that is how most
 * people think of a breakpoint.
 */
export function isLayoutLength(value: unknown): boolean {
	const raw = String(value ?? "").trim();
	if (!raw) return true;
	return /^\d+(\.\d+)?$/.test(raw) || isLengthValue(raw);
}

/** The CSS for a size (see `isLayoutLength`), or "" for one it can't use. */
export function layoutLength(value: unknown): string {
	const raw = String(value ?? "").trim();
	if (!raw || !isLayoutLength(raw)) return "";
	return /^\d+(\.\d+)?$/.test(raw) ? `${raw}px` : raw;
}

/**
 * Puts a layout's values on its host as custom properties, and takes away the ones it no longer
 * has. Variables rather than `gap:` or `padding:` themselves, so the rules that use them stay in
 * the stylesheet, where a page's own class can still win; and set one by one rather than as a
 * `style` attribute, so a `style` the page gives the tag is left alone.
 */
export function applyLayoutVars(el: { style?: CSSStyleDeclaration } | null, vars: Record<string, string>): void {
	const style = el?.style;
	if (!style) return;
	for (const [name, value] of Object.entries(vars)) {
		if (value === "") style.removeProperty(name);
		else if (style.getPropertyValue(name) !== value) style.setProperty(name, value);
	}
}

/** A store field for a gap or padding: a token number or a CSS spacing value (see above). */
export function spacingField(name: string, value = "") {
	return types.optional(types.refinement(name, types.string, isLayoutSpacing), value);
}

/**
 * A store field for a size: a CSS length, or a number of pixels — as a string (`'480'`) or as
 * the number itself (`stackBelow=480`), which is how a page writes a breakpoint in Imba.
 */
export function lengthField(name: string, value = "") {
	return types.optional(
		types.union(
			types.refinement(name, types.string, isLayoutLength),
			types.refinement(`${name}Pixels`, types.number, (n) => Number.isFinite(n) && n >= 0),
		),
		value,
	);
}

const MARKED = "data-simba-listitem";

/**
 * Makes a layout's children the items of its list (`role='list'` on the layout), or stops them
 * being. Only children with no role of their own are touched, and only ones this marked are
 * unmarked, so a page's own roles are left alone. Run after every render: children come and go.
 */
export function markListItems(el: Element | null, list: boolean): void {
	if (!el?.children) return;
	for (const child of Array.from(el.children)) {
		const marked = child.hasAttribute(MARKED);
		if (list && !marked && !child.hasAttribute("role")) {
			child.setAttribute("role", "listitem");
			child.setAttribute(MARKED, "");
		} else if (!list && marked) {
			child.removeAttribute("role");
			child.removeAttribute(MARKED);
		}
	}
}

/** One column in a Grid's `columns` list: `2fr`, a length, `auto`, `min-content`, `max-content`. */
function isTrack(word: string): boolean {
	return /^\d+(\.\d+)?fr$/.test(word) || ["auto", "min-content", "max-content"].includes(word) || isLengthValue(word);
}

/**
 * A Grid's `columns`: how many (`'3'`), `'auto'` (as many as fit at `minItemWidth`), or the
 * columns themselves (`'2fr 1fr'`, `'240px 1fr'`). Empty is one column.
 */
export function isGridColumns(value: unknown): boolean {
	const raw = String(value ?? "").trim();
	if (!raw || raw === "auto") return true;
	if (/^\d+$/.test(raw)) return Number(raw) >= 1 && Number(raw) <= 24;
	const words = raw.split(/\s+/);
	return words.length <= 24 && words.every(isTrack);
}

/**
 * The `grid-template-columns` for a Grid's columns. Every fraction is `minmax(0, …)`: a bare
 * `1fr` will not shrink below its longest content, so one wide code line or table pushes the
 * whole grid wider than the room it has. And `'auto'` fills rows with columns at least
 * `minItemWidth` wide, never wider than the grid itself.
 */
export function gridColumns(value: unknown, minItemWidth: unknown = ""): string {
	const raw = String(value ?? "").trim();
	if (!isGridColumns(raw)) return "";
	if (!raw) return "minmax(0, 1fr)";
	if (raw === "auto") return `repeat(auto-fill, minmax(min(100%, ${layoutLength(minItemWidth) || "16rem"}), 1fr))`;
	if (/^\d+$/.test(raw)) return `repeat(${raw}, minmax(0, 1fr))`;
	return raw
		.split(/\s+/)
		.map((word) => (word.endsWith("fr") ? `minmax(0, ${word})` : word))
		.join(" ");
}

/** A store field for a Grid's columns (see `isGridColumns`). */
export function columnsField(name: string, value = "") {
	return types.optional(types.refinement(name, types.string, isGridColumns), value);
}

/**
 * Tells a layout when its own width crosses a line, so it can change shape where it has less
 * room rather than where the window does: a Grid inside a narrow card stacks though the window
 * is wide. One observer for all of them; `callback` gets the element's width.
 */
let observer: ResizeObserver | null = null;
const watched = new WeakMap<Element, (width: number) => void>();

export function watchWidth(el: Element, callback: (width: number) => void): void {
	if (typeof ResizeObserver === "undefined") return;
	observer ??= new ResizeObserver((entries) => {
		for (const entry of entries) watched.get(entry.target)?.(entry.contentRect.width);
	});
	watched.set(el, callback);
	observer.observe(el);
}

export function unwatchWidth(el: Element): void {
	watched.delete(el);
	observer?.unobserve(el);
}
