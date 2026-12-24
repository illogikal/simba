/**
 * Whether a value a page typed is one CSS could use.
 *
 * Both the spacing field and the font field keep what was typed rather than rewriting it, which
 * is only a kindness if they also say when what was typed cannot work. They ask the same
 * questions of different properties — is this a length, is it one of these words, does it at
 * least have its brackets in order — so the questions live here rather than in either of them.
 *
 * **These rules are deliberately looser than CSS.** The point is to catch a colour in a length
 * field and a bracket left open, not to re-implement a parser: `calc()` is a small language of
 * its own, and anything strict enough to reject bad arithmetic would reject good arithmetic
 * first. A component that wants the last word asks the browser with `CSS.supports`, which is
 * exact — but only ever to *widen* what these rules allow, never to overrule them, because the
 * CSS tokenizer closes a bracket you left open and would wave `var(--x` straight through.
 */

/**
 * Every unit CSS has for a length, longest first so `rem` is not read as `em` and `svmin` not as
 * `sv`. Percentages count as a unit here: a spacing hook takes one as readily as a pixel.
 */
const LENGTH_UNITS = [
	"svmin",
	"svmax",
	"lvmin",
	"lvmax",
	"dvmin",
	"dvmax",
	"vmin",
	"vmax",
	"svw",
	"svh",
	"svi",
	"svb",
	"lvw",
	"lvh",
	"lvi",
	"lvb",
	"dvw",
	"dvh",
	"dvi",
	"dvb",
	"rlh",
	"rem",
	"rex",
	"rch",
	"ric",
	"rcap",
	"cap",
	"cqw",
	"cqh",
	"cqi",
	"cqb",
	"cqmin",
	"cqmax",
	"px",
	"em",
	"ex",
	"ch",
	"ic",
	"lh",
	"vw",
	"vh",
	"vi",
	"vb",
	"cm",
	"mm",
	"in",
	"pt",
	"pc",
	"q",
	"%",
];

/**
 * The words a length can be instead of a measurement. `auto` and the sizing keywords answer
 * "how much space"; the last five are what CSS lets any property be given.
 */
const LENGTH_WORDS = [
	"auto",
	"none",
	"normal",
	"fit-content",
	"min-content",
	"max-content",
	"available",
	"stretch",
	"inherit",
	"initial",
	"unset",
	"revert",
	"revert-layer",
];

/**
 * Functions whose result can stand where a length can. What is inside them is not checked beyond
 * its brackets balancing, for the reason given at the top of this file.
 */
const LENGTH_FUNCTIONS = [
	"var",
	"calc",
	"min",
	"max",
	"clamp",
	"env",
	"round",
	"mod",
	"rem",
	"abs",
	"sign",
	"fit-content",
	"minmax",
	"anchor-size",
	"attr",
];

const NUMBER = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;
const CUSTOM_PROPERTY = /^--[A-Za-z0-9_-]+$/;

/** A `var(--name)` or `var(--name, fallback)`, or a bare `--name`. */
export function isVariableValue(text: string): boolean {
	const raw = String(text ?? "").trim();
	if (!raw) return false;
	if (CUSTOM_PROPERTY.test(raw)) return true;
	if (!/^var\(/i.test(raw)) return false;
	return bracketsBalance(raw) && raw.endsWith(")");
}

/**
 * Splits on the spaces between values, leaving the ones inside brackets alone: `8px 12px` is two
 * values and `calc(1px + 2px)` is one.
 */
export function splitValues(text: string): string[] {
	const parts: string[] = [];
	let depth = 0;
	let current = "";
	for (const char of String(text ?? "")) {
		if (char === "(") depth += 1;
		else if (char === ")") depth -= 1;
		if (depth === 0 && /\s/.test(char)) {
			if (current) parts.push(current);
			current = "";
		} else {
			current += char;
		}
	}
	if (current) parts.push(current);
	return parts;
}

/**
 * Whether brackets open and close in order and in pairs. An unbalanced one is the single most
 * common thing to type into a field like this — `var(--spectrum-spacing-200` — and the one a
 * regex alone, and the browser's own parser, will wave through.
 */
export function bracketsBalance(text: string): boolean {
	let depth = 0;
	for (const char of String(text ?? "")) {
		if (char === "(") depth += 1;
		else if (char === ")") {
			depth -= 1;
			if (depth < 0) return false;
		}
	}
	return depth === 0;
}

/** One value, as CSS would take it where a length belongs. */
export function isLengthValue(text: string): boolean {
	const raw = String(text ?? "").trim();
	if (!raw) return false;
	const lower = raw.toLowerCase();
	if (LENGTH_WORDS.includes(lower)) return true;
	// A bare number is a length only when it is zero. Everywhere else CSS wants the unit, and a
	// field that accepted `12` would be promising something the browser then drops.
	if (NUMBER.test(raw)) return Number.parseFloat(raw) === 0;
	const call = raw.match(/^([a-zA-Z-]+)\(/)?.[1];
	if (call) {
		if (!bracketsBalance(raw) || !raw.endsWith(")")) return false;
		return LENGTH_FUNCTIONS.includes(call.toLowerCase());
	}
	if (CUSTOM_PROPERTY.test(raw)) return true;
	for (const unit of LENGTH_UNITS) {
		if (lower.endsWith(unit)) {
			return NUMBER.test(raw.slice(0, raw.length - unit.length));
		}
	}
	return false;
}

/**
 * Everything in the field, which may be more than one value: a hook feeding `padding` or `inset`
 * takes two or four, and rejecting those would make a spacing field wrong for a third of what the
 * Mods panel points it at.
 */
export function isSpacingValue(text: string): boolean {
	const raw = String(text ?? "").trim();
	if (!raw) return false;
	if (!bracketsBalance(raw)) return false;
	const parts = splitValues(raw);
	if (!parts.length) return false;
	return parts.every((part) => isLengthValue(part));
}

/**
 * A value for a property whose answers are a fixed set of words — `text-transform`,
 * `font-variant-caps` and the rest. A variable is always allowed: what it resolves to is the
 * page's business, and a field that rejected `var(--brand-case)` would be refusing the whole
 * point of a token.
 */
export function isKeywordValue(text: string, words: readonly string[]): boolean {
	const raw = String(text ?? "").trim();
	if (!raw) return false;
	if (!bracketsBalance(raw)) return false;
	if (isVariableValue(raw)) return true;
	const lower = raw.toLowerCase();
	if (["inherit", "initial", "unset", "revert", "revert-layer"].includes(lower)) return true;
	// More than one word is how several of these are written — `all-small-caps slashed-zero` on
	// `font-variant-numeric`, `underline overline` on a decoration — so each word is asked
	// separately and all of them have to be known.
	return splitValues(lower).every((word) => words.includes(word));
}
