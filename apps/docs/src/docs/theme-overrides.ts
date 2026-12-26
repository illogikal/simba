/**
 * A theme of your own: Spectrum variables given new values.
 *
 * The color studio writes overrides here, the docs site applies them live (`applyOverrides`
 * puts one <style> after the bundled CSS, so they win on order rather than specificity), and
 * `exportImba` / `exportCss` write the whole set as one file an app can import. The file is
 * the point: the set of overrides a designer collects here is a theme, and dropping that one
 * file into an app restyles every simba component in it.
 *
 * A variable can be set for both color schemes ("all" → `.spectrum`) or for one of them
 * ("light"/"dark" → `.spectrum--light` / `.spectrum--dark`), because a color that works on
 * white rarely works on black.
 *
 * The selectors repeat the class (`.spectrum--light.spectrum--light`). Imba compiles every
 * `global css` selector with `:not(._0)` on the end, so simba's own tokens land at specificity
 * 0-2-0 and a plain `.spectrum--light { … }` loses to them however late it comes. Repeating
 * the class matches that, and in the Imba export it goes one better (Imba adds its `:not(._0)`
 * to ours too), so a theme file wins whichever order the imports happen to be in.
 */

export const OVERRIDE_SCOPES = ["all", "light", "dark"] as const;
export type OverrideScope = (typeof OVERRIDE_SCOPES)[number];

export interface Override {
	/** the variable, with its leading dashes: `--spectrum-accent-color-900` */
	name: string;
	/** the new value, as CSS writes it: `#3b63fb`, `4px`, `var(--spectrum-gray-800)` */
	value: string;
	scope: OverrideScope;
}

export const STYLE_ELEMENT_ID = "docs-theme-overrides";

/** The class each scope applies under. */
export const SCOPE_CLASS: Record<OverrideScope, string> = {
	all: ".spectrum",
	light: ".spectrum--light",
	dark: ".spectrum--dark",
};

/** What the files and the live <style> actually use: the class twice, to outweigh Imba's `:not(._0)`. */
export const SELECTORS: Record<OverrideScope, string> = Object.fromEntries(
	OVERRIDE_SCOPES.map((scope) => [scope, `${SCOPE_CLASS[scope]}${SCOPE_CLASS[scope]}`]),
) as Record<OverrideScope, string>;

/** A name must look like a custom property, and a value must not escape its declaration. */
export function isValidOverride(name: string, value: string): boolean {
	return /^--[a-zA-Z0-9-]+$/.test(name) && value.trim().length > 0 && !/[;{}<>]/.test(value);
}

/** The overrides grouped by scope, each group sorted by name, skipping anything invalid. */
function byScope(overrides: Override[]): [OverrideScope, Override[]][] {
	return OVERRIDE_SCOPES.map((scope) => [
		scope,
		overrides
			.filter((o) => o.scope === scope && isValidOverride(o.name, o.value))
			.sort((a, b) => a.name.localeCompare(b.name)),
	]).filter(([, items]) => (items as Override[]).length > 0) as [OverrideScope, Override[]][];
}

/** The overrides as CSS. Empty when there is nothing to write. */
export function toCss(overrides: Override[]): string {
	return byScope(overrides)
		.map(([scope, items]) => `${SELECTORS[scope]} {\n${items.map((o) => `\t${o.name}: ${o.value};`).join("\n")}\n}`)
		.join("\n\n");
}

/**
 * Puts the overrides on the page, in a <style> at the end of <head> so they come after the
 * bundled token CSS. Call it with an empty list to take them off again.
 */
export function applyOverrides(overrides: Override[], doc: Document = globalThis.document): void {
	const css = toCss(overrides);
	let style = doc.getElementById(STYLE_ELEMENT_ID) as HTMLStyleElement | null;
	if (!css) {
		style?.remove();
		return;
	}
	if (!style) {
		style = doc.createElement("style");
		style.id = STYLE_ELEMENT_ID;
		doc.head.append(style);
	}
	style.textContent = css;
}

const HEADER = "simba theme — made in the docs' color studio";

/**
 * What a theme knows about itself, written into the file's comment and read back out of it.
 *
 * It travels in the comment rather than in a rule because it is not style: an app loading the
 * file should get the variables and nothing else, and a comment is the one place a note can sit
 * where every CSS and Imba parser already knows to ignore it.
 */
export interface ThemeMeta {
	name: string;
	/** epoch milliseconds, or 0 where the theme predates these fields */
	createdAt: number;
	updatedAt: number;
	count: number;
}

/** `2026-12-25T18:42:11.004Z`, or "" for a time that was never recorded. */
function asTime(ms: number): string {
	return Number.isFinite(ms) && ms > 0 ? new Date(ms).toISOString() : "";
}

/**
 * The meta lines, each prefixed for the file being written. One `key: value` per line so the
 * reader below can be a two-line regex rather than a parser, and so a person opening the file
 * can read it without being told how.
 */
function metaLines(meta: ThemeMeta | null, prefix: string): string[] {
	if (!meta) return [];
	const rows: string[] = [
		`${prefix} name: ${meta.name}`,
		`${prefix} created: ${asTime(meta.createdAt)}`,
		`${prefix} updated: ${asTime(meta.updatedAt)}`,
		`${prefix} count: ${meta.count}`,
	];
	return rows;
}

/**
 * Reads back what `metaLines` wrote. Only the fields that are actually there: a file written by
 * hand, or by an older version of this page, has no comment to read, and gets zeros rather than
 * invented times.
 *
 * `createdAt` surviving a round trip is the point — a theme exported and re-imported is the same
 * theme, and should not claim to have been made the day it came back.
 */
export function parseThemeMeta(text: string): Partial<ThemeMeta> {
	const out: Partial<ThemeMeta> = {};
	for (const line of text.split("\n")) {
		const row = /^\s*(?:#|\/\*|\*)?\s*(name|created|updated|count)\s*:\s*(.*?)\s*$/.exec(line);
		if (!row) continue;
		const key = row[1] as string;
		const value = row[2] ?? "";
		if (key === "name" && value) out.name = value;
		if (key === "count" && /^\d+$/.test(value)) out.count = Number(value);
		if (key === "created" || key === "updated") {
			const at = value ? Date.parse(value) : Number.NaN;
			if (Number.isFinite(at)) out[key === "created" ? "createdAt" : "updatedAt"] = at;
		}
	}
	return out;
}

/** The theme as a stylesheet, for an app that doesn't build Imba. */
export function exportCss(overrides: Override[], date = new Date(), meta: ThemeMeta | null = null): string {
	return [
		`/* ${HEADER}, ${date.toISOString().slice(0, 10)}.`,
		...metaLines(meta, "  "),
		"   Outputting the css class twice, to outweigh Imba's `:not(._0)` framework styling.",
		"   Load it after simba's own CSS; these rules win because they come later. */",
		"",
		toCss(overrides),
		"",
	].join("\n");
}

/**
 * The theme as an Imba file: `import './<stem>.styles'` after `import 'simba/theme'`.
 * `stem` is the file's own name, so the instructions in it name the file being read.
 */
export function exportImba(
	overrides: Override[],
	date = new Date(),
	stem = "simba-theme",
	meta: ThemeMeta | null = null,
): string {
	const blocks = byScope(overrides).map(([scope, items]) =>
		[`global css ${SELECTORS[scope]}`, ...items.map((o) => `\t${o.name}: ${o.value}`)].join("\n"),
	);
	return [
		`# ${HEADER}, ${date.toISOString().slice(0, 10)}.`,
		"#",
		...metaLines(meta, "#"),
		...(meta ? ["#"] : []),
		"# Outputting the css class twice, to outweigh Imba's `:not(._0)` framework styling.",
		"# Import it after simba's theme. These rules come later, so they win:",
		"#",
		"#   import 'simba/theme'",
		`#   import './${stem}.styles'`,
		"",
		blocks.join("\n\n"),
		"",
	].join("\n");
}

/** Reads a theme file written by either exporter, so a saved theme can be loaded back. */
export function parseTheme(text: string): Override[] {
	const overrides: Override[] = [];
	let scope: OverrideScope | null = null;
	for (const line of text.split("\n")) {
		// the doubled selector the exporters write, and the plain one, so a hand-written file loads too
		const selector = /^(?:global css\s+)?((?:\.spectrum(?:--light|--dark)?)+)\s*\{?\s*$/.exec(line.trim());
		if (selector) {
			const classes = [
				...new Set(
					selector[1]!
						.split(".")
						.filter(Boolean)
						.map((c) => `.${c}`),
				),
			];
			scope = classes.length === 1 ? (OVERRIDE_SCOPES.find((s) => SCOPE_CLASS[s] === classes[0]) ?? null) : null;
			continue;
		}
		if (line.trim() === "}") {
			scope = null;
			continue;
		}
		const declaration = /^(--[a-zA-Z0-9-]+)\s*:\s*(.+?);?$/.exec(line.trim());
		if (declaration && scope) {
			const override = { name: declaration[1]!, value: declaration[2]!.trim(), scope };
			if (isValidOverride(override.name, override.value)) overrides.push(override);
		}
	}
	return overrides;
}
