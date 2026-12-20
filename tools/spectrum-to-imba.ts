/**
 * Copies Adobe Spectrum CSS into Imba style files: each `.styles.imba` file holds the
 * Spectrum rules of one package as Imba `global css` blocks, next to the component that
 * uses them (button.imba + button.styles.imba).
 *
 *   bun run styles            regenerate every file after updating a @spectrum-css package
 *   bun run styles --check    fail if a file is out of date (used by the tests)
 *
 * The conversion keeps Spectrum's selectors, order and values, and only changes what Imba
 * writes differently:
 *
 *   :hover :focus :focus-visible :active :disabled :empty :after :before   →  @hover @focus … @after
 *   :not(…) :has(…)                                                      →  @not(…) @has(…)
 *   @media (…) { … }                                                      →  global css @media(…) with nested rules
 *   transition: …                                                         →  transition-property / -duration / -timing-function / -delay
 *                                                                            (Imba turns `transition` into its own tween system)
 *   inset: x                                                              →  inset-block + inset-inline
 *                                                                            (Imba's `inset` also sets position:absolute)
 *   transparent / white / black                                           →  rgb(0 0 0 / 0%) / rgb(255 255 255) / rgb(0 0 0)
 *                                                                            (Imba rewrites these keywords, even in custom
 *                                                                            properties: `transparent` became transparent white)
 *
 * Imba adds `:not(._0)` to every global rule, which raises all of them by the same amount,
 * so Spectrum's own cascade between its rules is unchanged.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative, resolve } from "node:path";

// the component library: SOURCES paths and the @spectrum-css packages are its own
const root = resolve(import.meta.dir, "../packages/components");
const require = createRequire(join(root, "package.json"));

export interface StyleSource {
	/** generated file, relative to packages/components */
	out: string;
	/** what the styles are for, used in the header */
	title: string;
	/** CSS files inside the package, in cascade order */
	files: string[];
	package: string;
	/**
	 * More packages whose CSS this component is drawn with, after its own, in cascade order.
	 * A Spectrum component built out of others (a combo box is a text field, a picker button
	 * and a menu in a popover) needs their rules too, and simba has no component of its own
	 * to put them in.
	 */
	with?: { package: string; files: string[] }[];
	/** the design tokens: leave out the tokens of Spectrum components simba doesn't have */
	tokens?: boolean;
}

export const SOURCES: StyleSource[] = [
	{
		out: "src/theme/tokens.styles.imba",
		title: "Spectrum design tokens (global, light, dark, medium, large)",
		package: "@spectrum-css/tokens",
		files: ["dist/css/index.css"],
		tokens: true,
	},
	{
		out: "src/components/button/button.styles.imba",
		title: "Spectrum button (base + Spectrum theme, then the Express theme)",
		package: "@spectrum-css/button",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/icon/icon.styles.imba",
		title: "Spectrum icon (sizes and fill)",
		package: "@spectrum-css/icon",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/progress-circle/progress-circle.styles.imba",
		title: "Spectrum progress circle (base + Spectrum theme, then the Express theme)",
		package: "@spectrum-css/progresscircle",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/badge/badge.styles.imba",
		title: "Spectrum badge",
		package: "@spectrum-css/badge",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/avatar/avatar.styles.imba",
		title: "Spectrum avatar",
		package: "@spectrum-css/avatar",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/action-button/action-button.styles.imba",
		title: "Spectrum action button",
		package: "@spectrum-css/actionbutton",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/close-button/close-button.styles.imba",
		title: "Spectrum close button",
		package: "@spectrum-css/closebutton",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/field-label/field-label.styles.imba",
		title: "Spectrum field label",
		package: "@spectrum-css/fieldlabel",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/action-group/action-group.styles.imba",
		title: "Spectrum action group",
		package: "@spectrum-css/actiongroup",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/breadcrumbs/breadcrumbs.styles.imba",
		title: "Spectrum breadcrumbs",
		package: "@spectrum-css/breadcrumb",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/action-bar/action-bar.styles.imba",
		title: "Spectrum action bar",
		package: "@spectrum-css/actionbar",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/asset/asset.styles.imba",
		title: "Spectrum asset",
		package: "@spectrum-css/asset",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/asset-card/asset-card.styles.imba",
		title: "Spectrum asset card",
		package: "@spectrum-css/assetcard",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/asset-list/asset-list.styles.imba",
		title: "Spectrum asset list",
		package: "@spectrum-css/assetlist",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/accordion/accordion.styles.imba",
		title: "Spectrum accordion",
		package: "@spectrum-css/accordion",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/action-menu/action-menu.styles.imba",
		title: "Spectrum action menu",
		package: "@spectrum-css/menu",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/button-group/button-group.styles.imba",
		title: "Spectrum button group",
		package: "@spectrum-css/buttongroup",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/card/card.styles.imba",
		title: "Spectrum card",
		package: "@spectrum-css/card",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/checkbox/checkbox.styles.imba",
		title: "Spectrum checkbox",
		package: "@spectrum-css/checkbox",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/clear-button/clear-button.styles.imba",
		title: "Spectrum clear button",
		package: "@spectrum-css/clearbutton",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/coach-indicator/coach-indicator.styles.imba",
		title: "Spectrum coach indicator",
		package: "@spectrum-css/coachindicator",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/coach-mark/coach-mark.styles.imba",
		title: "Spectrum coach mark",
		package: "@spectrum-css/coachmark",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/color-handle/color-handle.styles.imba",
		title: "Spectrum color handle",
		package: "@spectrum-css/colorhandle",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/color-loupe/color-loupe.styles.imba",
		title: "Spectrum color loupe",
		package: "@spectrum-css/colorloupe",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/color-area/color-area.styles.imba",
		title: "Spectrum color area",
		package: "@spectrum-css/colorarea",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/color-slider/color-slider.styles.imba",
		title: "Spectrum color slider",
		package: "@spectrum-css/colorslider",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/color-wheel/color-wheel.styles.imba",
		title: "Spectrum color wheel",
		package: "@spectrum-css/colorwheel",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/dial/dial.styles.imba",
		title: "Spectrum dial",
		package: "@spectrum-css/dial",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/combo-box/combo-box.styles.imba",
		title: "Spectrum combo box",
		package: "@spectrum-css/combobox",
		files: ["dist/index.css", "dist/themes/express.css"],
		with: [
			{ package: "@spectrum-css/textfield", files: ["dist/index.css", "dist/themes/express.css"] },
			{ package: "@spectrum-css/pickerbutton", files: ["dist/index.css", "dist/themes/express.css"] },
			{ package: "@spectrum-css/menu", files: ["dist/index.css", "dist/themes/express.css"] },
			{ package: "@spectrum-css/popover", files: ["dist/index.css", "dist/themes/express.css"] },
		],
	},
	{
		out: "src/components/date-picker/date-picker.styles.imba",
		title: "Spectrum date picker",
		package: "@spectrum-css/datepicker",
		files: ["dist/index.css", "dist/themes/express.css"],
		// Spectrum's calendar CSS is not listed here: the picker renders the Calendar
		// component, which brings its own (date-picker.imba imports calendar.styles). Listing
		// it would put the same 300 lines in two bundles and make either file's local rules a
		// coin toss, since both would be fighting the same Spectrum selectors.
		with: [
			{ package: "@spectrum-css/textfield", files: ["dist/index.css", "dist/themes/express.css"] },
			{ package: "@spectrum-css/pickerbutton", files: ["dist/index.css", "dist/themes/express.css"] },
			{ package: "@spectrum-css/popover", files: ["dist/index.css", "dist/themes/express.css"] },
		],
	},
	{
		out: "src/components/divider/divider.styles.imba",
		title: "Spectrum divider",
		package: "@spectrum-css/divider",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/drop-indicator/drop-indicator.styles.imba",
		title: "Spectrum drop indicator",
		package: "@spectrum-css/dropindicator",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/floating-action-button/floating-action-button.styles.imba",
		title: "Spectrum floating action button",
		package: "@spectrum-css/floatingactionbutton",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/dialog/dialog.styles.imba",
		title: "Spectrum dialog",
		package: "@spectrum-css/dialog",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/drop-zone/drop-zone.styles.imba",
		title: "Spectrum drop zone",
		package: "@spectrum-css/dropzone",
		files: ["dist/index.css", "dist/themes/express.css"],
		// what a drop zone holds before anything is dropped on it is an <IllustratedMessage>,
		// which carries @spectrum-css/illustratedmessage itself
	},
	{
		out: "src/components/field-group/field-group.styles.imba",
		title: "Spectrum field group",
		package: "@spectrum-css/fieldgroup",
		files: ["dist/index.css"],
		// the words under a group are a <HelpText>, which carries @spectrum-css/helptext itself
	},
	{
		out: "src/components/tabs/tabs.styles.imba",
		title: "Spectrum tabs",
		package: "@spectrum-css/tabs",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/calendar/calendar.styles.imba",
		title: "Spectrum calendar",
		package: "@spectrum-css/calendar",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/help-text/help-text.styles.imba",
		title: "Spectrum help text",
		package: "@spectrum-css/helptext",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/illustrated-message/illustrated-message.styles.imba",
		title: "Spectrum illustrated message",
		package: "@spectrum-css/illustratedmessage",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/in-field-button/in-field-button.styles.imba",
		title: "Spectrum in field button",
		package: "@spectrum-css/infieldbutton",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/in-line-alert/in-line-alert.styles.imba",
		title: "Spectrum in line alert",
		package: "@spectrum-css/inlinealert",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/link/link.styles.imba",
		title: "Spectrum link",
		package: "@spectrum-css/link",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/menu/menu.styles.imba",
		title: "Spectrum menu",
		package: "@spectrum-css/menu",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/logic-button/logic-button.styles.imba",
		title: "Spectrum logic button",
		package: "@spectrum-css/logicbutton",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/meter/meter.styles.imba",
		title: "Spectrum meter",
		package: "@spectrum-css/meter",
		files: ["dist/index.css"],
		// @spectrum-css/meter is a layer of --mod-progressbar-* values and nothing else: the
		// bar it colours in is the progress bar's, so that package comes with it. simba has no
		// ProgressBar component, so the meter is the only thing carrying this CSS.
		with: [{ package: "@spectrum-css/progressbar", files: ["dist/index.css"] }],
	},
	{
		out: "src/components/modal/modal.styles.imba",
		title: "Spectrum modal",
		package: "@spectrum-css/modal",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/pagination/pagination.styles.imba",
		title: "Spectrum pagination",
		package: "@spectrum-css/pagination",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/popover/popover.styles.imba",
		title: "Spectrum popover",
		package: "@spectrum-css/popover",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/picker-button/picker-button.styles.imba",
		title: "Spectrum picker button",
		package: "@spectrum-css/pickerbutton",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/picker/picker.styles.imba",
		title: "Spectrum picker",
		package: "@spectrum-css/picker",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/progress-bar/progress-bar.styles.imba",
		title: "Spectrum progress bar",
		package: "@spectrum-css/progressbar",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/radio/radio.styles.imba",
		title: "Spectrum radio",
		package: "@spectrum-css/radio",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/rating/rating.styles.imba",
		title: "Spectrum rating",
		package: "@spectrum-css/rating",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/status-light/status-light.styles.imba",
		title: "Spectrum status light",
		package: "@spectrum-css/statuslight",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/steplist/steplist.styles.imba",
		title: "Spectrum steplist",
		package: "@spectrum-css/steplist",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/stepper/stepper.styles.imba",
		title: "Spectrum stepper",
		package: "@spectrum-css/stepper",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/slider/slider.styles.imba",
		title: "Spectrum slider",
		package: "@spectrum-css/slider",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/split-view/split-view.styles.imba",
		title: "Spectrum split view",
		package: "@spectrum-css/splitview",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/side-nav/side-nav.styles.imba",
		title: "Spectrum side nav",
		package: "@spectrum-css/sidenav",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/search/search.styles.imba",
		title: "Spectrum search",
		package: "@spectrum-css/search",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/switch/switch.styles.imba",
		title: "Spectrum switch",
		package: "@spectrum-css/switch",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/text-field/text-field.styles.imba",
		title: "Spectrum text field",
		package: "@spectrum-css/textfield",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/tag/tag.styles.imba",
		title: "Spectrum tag",
		package: "@spectrum-css/tag",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/tag-group/tag-group.styles.imba",
		title: "Spectrum tag group",
		package: "@spectrum-css/taggroup",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/swatch/swatch.styles.imba",
		title: "Spectrum swatch",
		package: "@spectrum-css/swatch",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
	{
		out: "src/components/swatch-group/swatch-group.styles.imba",
		title: "Spectrum swatch group",
		package: "@spectrum-css/swatchgroup",
		files: ["dist/index.css"],
	},
	{
		out: "src/components/table/table.styles.imba",
		title: "Spectrum table",
		package: "@spectrum-css/table",
		files: ["dist/index.css", "dist/themes/express.css"],
	},
];

// ---------------------------------------------------------------- CSS parsing

type Decl = [property: string, value: string];
type Node =
	| { kind: "rule"; selector: string; decls: Decl[] }
	| { kind: "at"; name: string; params: string; children: Node[] };

function stripComments(css: string): string {
	return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

/** Index of the `}` that closes the block opened at `open`, skipping strings and parens. */
function blockEnd(css: string, open: number): number {
	let depth = 0;
	let quote = "";
	for (let i = open; i < css.length; i++) {
		const ch = css[i]!;
		if (quote) {
			if (ch === "\\") i++;
			else if (ch === quote) quote = "";
			continue;
		}
		if (ch === '"' || ch === "'") quote = ch;
		else if (ch === "{") depth++;
		else if (ch === "}" && --depth === 0) return i;
	}
	throw new Error("Unclosed block in CSS");
}

/** Splits on `sep` outside strings, parentheses and brackets. */
export function splitTop(text: string, sep: string): string[] {
	const parts: string[] = [];
	let depth = 0;
	let quote = "";
	let start = 0;
	for (let i = 0; i < text.length; i++) {
		const ch = text[i]!;
		if (quote) {
			if (ch === "\\") i++;
			else if (ch === quote) quote = "";
			continue;
		}
		if (ch === '"' || ch === "'") quote = ch;
		else if (ch === "(" || ch === "[") depth++;
		else if (ch === ")" || ch === "]") depth--;
		else if (ch === sep && depth === 0) {
			parts.push(text.slice(start, i));
			start = i + 1;
		}
	}
	parts.push(text.slice(start));
	return parts.map((p) => p.trim()).filter(Boolean);
}

function parseDecls(body: string): Decl[] {
	return splitTop(body, ";").map((decl) => {
		const colon = decl.indexOf(":");
		if (colon < 0) throw new Error(`Not a declaration: ${decl}`);
		return [
			decl.slice(0, colon).trim(),
			decl
				.slice(colon + 1)
				.replace(/\s+/g, " ")
				.trim(),
		] as Decl;
	});
}

export function parseCss(css: string): Node[] {
	const text = stripComments(css);
	const nodes: Node[] = [];
	let i = 0;
	while (i < text.length) {
		const open = text.indexOf("{", i);
		if (open < 0) {
			if (text.slice(i).trim()) throw new Error(`Unexpected CSS: ${text.slice(i, i + 60)}`);
			break;
		}
		const head = text.slice(i, open).replace(/\s+/g, " ").trim();
		const close = blockEnd(text, open);
		const body = text.slice(open + 1, close);
		if (head.startsWith("@")) {
			const [, name, params] = /^@([\w-]+)\s*(.*)$/.exec(head)!;
			nodes.push({ kind: "at", name: name!, params: params!.trim(), children: parseCss(body) });
		} else {
			nodes.push({ kind: "rule", selector: head, decls: parseDecls(body) });
		}
		i = close + 1;
	}
	return nodes;
}

// ---------------------------------------------------------------- conversion to Imba

const PSEUDO_TO_MODIFIER = [
	"focus-visible",
	"focus-within",
	"focus",
	"hover",
	"active",
	"disabled",
	"empty",
	"checked",
	"after",
	"before",
	"placeholder",
	"first-child",
	"last-child",
	// Imba's parser gives up on any pseudo-class it doesn't know, with an internal error that
	// names no selector. These all compile back to the real pseudo-class (checked by a test);
	// anything not listed is left alone, so a new one fails loudly instead of quietly becoming
	// a class selector — which is what `@any-link` does, and why the list isn't open-ended.
	"only-child",
	"only-of-type",
	"first-of-type",
	"last-of-type",
	"nth-child",
	"nth-of-type",
	"nth-last-child",
	"nth-last-of-type",
	"read-only",
	"read-write",
	"enabled",
	"indeterminate",
	"required",
	"optional",
	"valid",
	"invalid",
	"in-range",
	"out-of-range",
	"target",
	"visited",
	"link",
	"fullscreen",
];

const PSEUDO_PATTERN = new RegExp(`::?(${PSEUDO_TO_MODIFIER.join("|")})(?![\\w-])`, "g");

/**
 * `:not(a, b)` has to become `@not(a)@not(b)`, one argument each, never `@not(a, b)`.
 *
 * Imba mis-compiles a comma inside a modifier's parentheses when the rule sits in a `@media`
 * block: it reads the comma as the end of a selector in a list and prefixes what follows with
 * the media condition, giving `:not(.x, :media(hover: hover) .y)`. `:media(…)` is not a
 * pseudo-class, so the selector is invalid and the browser drops the whole rule. Nine rules
 * across three components were lost that way — every one of them a hover state, since
 * `@media (hover: hover)` is where Spectrum puts those.
 *
 * Chaining is equivalent (`:not(a):not(b)` matches what `:not(a, b)` matches) and compiles
 * cleanly. It is worth one note that it is not *identical*: `:not(a, b)` takes the specificity
 * of its heaviest argument, while the chain adds them up, so a converted rule sits a little
 * higher in the cascade than Spectrum wrote it. For these it only means a hover state beats
 * what it is meant to beat.
 */
function chainNots(part: string): string {
	let out = "";
	let i = 0;
	while (i < part.length) {
		const at = part.indexOf(":not(", i);
		if (at === -1) {
			out += part.slice(i);
			break;
		}
		out += part.slice(i, at);
		// find this :not()'s own closing bracket, so a nested one does not end it early
		let depth = 0;
		let end = at + 4;
		for (; end < part.length; end++) {
			if (part[end] === "(") depth++;
			else if (part[end] === ")" && --depth === 0) break;
		}
		const inner = part.slice(at + 5, end);
		out += splitTop(inner, ",")
			.map((one) => `@not(${one.trim()})`)
			.join("");
		i = end + 1;
	}
	return out;
}

/**
 * Imba's `@media` takes one parenthesised condition and nothing else.
 *
 * `@media(hover: hover)` compiles; `@media screen and (hover: hover)` is a parse error that
 * takes the whole file down with it, and a bare `@media screen` quietly compiles to
 * `@media (undefined)`. Spectrum writes one query with a media type — the Dialog's
 * `@media screen and (width <= 700px)`, which switches it to its full-screen layout on a small
 * window — so the type is dropped and the condition kept.
 *
 * Dropping `screen` widens the query to print as well. For the rules Spectrum puts behind it,
 * all of them layout, that is the better of the two wrong answers: a narrow-window dialog
 * layout is a reasonable thing to print, and the alternative is losing the file.
 */
function mediaParams(name: string, params: string): string {
	const text = params.trim();
	if (text.startsWith("(")) return text;
	const withoutType = text.replace(/^(?:only\s+)?(?:screen|all|print|speech)\s+and\s+/i, "");
	if (withoutType.startsWith("(")) return withoutType;
	throw new Error(`@${name} ${params}: Imba can only write a single parenthesised condition`);
}

/**
 * The conditions of one at-rule, one per emitted block.
 *
 * Imba writes a single parenthesised condition after `@media`: a comma-separated list is
 * "Rule expected after ','", and a media type in front of the condition crashes the compiler.
 * A list of conditions means the same as the same rules under each of them on its own, so
 * that is what is written — one block per condition, each with the rule's children.
 */
function mediaConditions(name: string, params: string): string[] {
	return splitTop(params, ",").map((part) => mediaParams(name, part));
}

export function convertSelector(selector: string): string {
	return splitTop(selector, ",")
		.map((part) =>
			chainNots(part)
				.replace(/\s+/g, " ")
				// `:has(…)` is `@has(…)` in Imba, like `@not`; written as plain CSS its colon
				// stops the parser ("Unexpected ':'"). A modifier inside it survives:
				// `@has(@focus)` comes back as `:has(:is(:focus, .\@focus))`, which still matches.
				.replace(/:has\(/g, "@has(")
				// Imba fails on `:lang(ja)` and `:dir(rtl)`; its own form is `@lang(ja)` /
				// `@dir(rtl)`, and both compile back to the plain CSS pseudo-class
				.replace(/:lang\(/g, "@lang(")
				.replace(/:dir\(/g, "@dir(")
				.replace(PSEUDO_PATTERN, "@$1"),
		)
		.join(", ");
}

const TIMING =
	/^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end|steps\(.*\)|cubic-bezier\(.*\)|linear\(.*\))$/;

/** `transition` shorthand → longhands (Imba rewrites the shorthand into its own tween system). */
export function expandTransition(value: string): Decl[] {
	const items = splitTop(value, ",");
	const props: string[] = [];
	const durations: string[] = [];
	const timings: string[] = [];
	const delays: string[] = [];
	for (const item of items) {
		const tokens = splitTop(item.replace(/\s+/g, " "), " ");
		let property = "all";
		let duration = "0s";
		let timing = "ease";
		let delay = "0s";
		let times = 0;
		for (const token of tokens) {
			if (TIMING.test(token)) timing = token;
			else if (/^(-?[\d.]+m?s|var\(|calc\()/.test(token)) {
				if (times++ === 0) duration = token;
				else delay = token;
			} else property = token;
		}
		props.push(property);
		durations.push(duration);
		timings.push(timing);
		delays.push(delay);
	}
	const out: Decl[] = [
		["transition-property", props.join(", ")],
		["transition-duration", durations.join(", ")],
		["transition-timing-function", timings.join(", ")],
	];
	// always all four: like the shorthand, a later rule must reset an earlier rule's delay
	out.push(["transition-delay", delays.join(", ")]);
	return out;
}

const KEYWORD_COLORS: Record<string, string> = {
	transparent: "rgb(0 0 0 / 0%)",
	white: "rgb(255 255 255)",
	black: "rgb(0 0 0)",
};

/** Spells the color keywords Imba would rewrite as rgb(), outside strings and var() names. */
export function protectKeywords(value: string): string {
	return value.replace(
		/(^|[\s,(])(transparent|white|black)(?=$|[\s,)])/g,
		(_m, before, word) => before + KEYWORD_COLORS[word],
	);
}

/**
 * `var(--x,)` — an empty fallback, which Spectrum uses for "this, or nothing" — becomes
 * `var(--x, initial)`. Imba's parser rejects the empty form, and a property's initial value
 * is what "nothing" means here: `transform: var(--spectrum-logical-rotation,)` is no rotation.
 * Dropping the comma instead would change what happens on an inherited property, where an
 * invalid var() falls back to the inherited value rather than to the initial one.
 */
export function fillEmptyFallbacks(value: string): string {
	return value.replace(/var\(\s*(--[\w-]+)\s*,\s*\)/g, "var($1, initial)");
}

/**
 * `rgb(27 127 245/10%)` becomes `rgb(27 127 245 / 10%)`. Imba's css parser reads the slash in
 * a colour function as division when nothing separates it, and drops the alpha: a 10% wash
 * came out as solid blue over an asset card's picture. With spaces around it the alpha
 * survives, and CSS reads both the same way.
 */
export function spaceColorAlpha(value: string): string {
	return value.replace(
		/\b(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(([^()]*)\)/gi,
		(whole, fn: string, args: string) => (args.includes("/") ? `${fn}(${args.replace(/\s*\/\s*/g, " / ")})` : whole),
	);
}

/**
 * `max(0px, (a - b)/2)` becomes `max(0px, (a - b) / 2)`. Imba's css parser gives up on a
 * division sign that sits against a bracket — a whole menu stylesheet failed to compile with
 * nothing but an internal error to go on — and CSS reads a spaced slash the same way. Only
 * slashes inside `calc()`, `min()`, `max()` and `clamp()` are touched, so a font shorthand or
 * a grid area keeps its own.
 */
export function spaceMathSlash(value: string): string {
	let out = "";
	const math: boolean[] = [];
	for (let at = 0; at < value.length; at++) {
		const char = value[at]!;
		if (char === "(") {
			math.push(/(?:calc|min|max|clamp)$/i.test(out) || math[math.length - 1] === true);
			out += char;
		} else if (char === ")") {
			math.pop();
			out += char;
		} else if (char === "/" && math[math.length - 1]) {
			out = `${out.replace(/\s+$/, "")} / `;
			while (/\s/.test(value[at + 1] ?? "")) at++;
		} else out += char;
	}
	return out;
}

export function convertDecl([property, rawValue]: Decl): Decl[] {
	// Imba writes `!important` as a modifier on the property (`background@important: …`), and
	// a bare `!important` in the value is a syntax error. Spectrum uses it in a handful of
	// places (a transparent text field background, the calendar's selected day), so the
	// modifier goes on every longhand the declaration turns into.
	if (/!important/i.test(rawValue)) {
		const plain = rawValue.replace(/\s*!important\s*/i, " ").trim();
		return convertDecl([property, plain]).map(([name, value]) => [`${name}@important`, value] as Decl);
	}
	const value = spaceMathSlash(
		spaceColorAlpha(fillEmptyFallbacks(/["']/.test(rawValue) ? rawValue : protectKeywords(rawValue))),
	);
	if (property.startsWith("--")) return [[property, value]];
	if (property === "transition") return expandTransition(value);
	if (property === "inset") {
		const parts = splitTop(value, " ");
		if (parts.length === 1)
			return [
				["inset-block", value],
				["inset-inline", value],
			];
		const [top, right = top, bottom = top, left = right] = parts;
		return [
			["top", top!],
			["right", right!],
			["bottom", bottom!],
			["left", left!],
		];
	}
	return [[property, value]];
}

/**
 * Spectrum nests `@media (hover: hover)` inside `@media (forced-colors: active)`, and Imba
 * cannot write a query with `and` in it at all — not in any spelling. The inner rules are
 * hoisted into the outer query instead, which they can be because each one already carries
 * `:hover` in its own selector: on a device that cannot hover, nothing matches either way.
 *
 * A nested `@supports (property: value)` is hoisted too — Spectrum uses it inside
 * `@media (forced-colors: active)` to prefer a system colour such as `SelectedItem`. The test
 * and the declaration say the same thing there: a browser that does not know the value drops
 * the declaration anyway and keeps whatever the unconditional rule gave it, which is the
 * fallback the query was guarding. A negated or compound condition is not safe that way, so it
 * still throws, as does any other nesting: dropping a real condition would change what the CSS
 * does.
 */
const HOISTABLE_NESTED = [
	// a hover rule already carries `:hover` in its own selector
	/^\(\s*hover\s*:\s*hover\s*\)$/,
	// one plain `(property: value)` test, no `not`, `and` or `or`
	/^\(\s*[-\w]+\s*:\s*[^()]+\)$/,
];

export function flattenMedia(nodes: Node[]): Node[] {
	return nodes.map((node) => {
		if (node.kind === "rule") return node;
		const children: Node[] = [];
		for (const child of flattenMedia(node.children)) {
			if (child.kind === "at" && (child.name === "media" || child.name === "supports")) {
				const params = child.params.trim();
				const hoistable =
					child.name === "supports" ? HOISTABLE_NESTED[1]!.test(params) : HOISTABLE_NESTED[0]!.test(params);
				if (!hoistable)
					throw new Error(
						`Nested @${child.name} ${child.params} inside @${node.name} ${node.params} cannot be written in Imba`,
					);
				children.push(...child.children);
			} else children.push(child);
		}
		return { ...node, children };
	});
}

const VENDOR_PSEUDO_CLASS = /(?<!:):-(moz|ms|webkit|o)-/;

function emit(nodes: Node[], indent: number, top: boolean): string[] {
	const pad = "\t".repeat(indent);
	const lines: string[] = [];
	for (const node of top ? flattenMedia(nodes) : nodes) {
		if (node.kind === "rule") {
			// A one-colon vendor pseudo-class (`:-moz-ui-invalid`, `:-ms-input-placeholder`) has no
			// Imba form and crashes its compiler, and each is a browser's own fallback for
			// something Spectrum also styles the standard way, so the rule is left out.
			// Vendor pseudo-*elements* (`::-webkit-search-cancel-button`) compile and are kept.
			if (VENDOR_PSEUDO_CLASS.test(node.selector)) continue;
			const selector = node.selector.match(/^[\d.]+%|^from$|^to$/) ? node.selector : convertSelector(node.selector);
			lines.push(`${pad}${top ? "global css " : ""}${selector}`);
			for (const decl of node.decls.flatMap(convertDecl)) lines.push(`${pad}\t${decl[0]}: ${decl[1]}`);
		} else if (node.name === "media" || node.name === "supports" || node.name === "container") {
			if (!top) throw new Error(`Nested @${node.name} is not supported`);
			for (const condition of mediaConditions(node.name, node.params)) {
				lines.push(`global css @${node.name}${condition}`);
				lines.push(...emit(node.children, indent + 1, false));
			}
		} else if (node.name === "keyframes") {
			if (!top) throw new Error("Nested @keyframes is not supported");
			lines.push(`global css @keyframes ${node.params}`);
			lines.push(...emit(node.children, indent + 1, false));
		} else {
			throw new Error(`Unsupported at-rule @${node.name}`);
		}
		if (top) lines.push("");
	}
	return lines;
}

export function cssToImba(css: string): string {
	return emit(parseCss(css), 0, true).join("\n");
}

// ---------------------------------------------------------------- files

function packageDir(name: string): string {
	return dirname(require.resolve(`${name}/package.json`));
}

/**
 * Line that starts a file's hand-written section. Everything from it to the end of the file
 * is the component's own styles: `bun run styles` keeps it and `--check` ignores it.
 */
export const LOCAL_MARKER = "# ==== Local styles";

/** Splits a .styles.imba file into its generated Spectrum part and its local section ("" if none). */
export function splitLocal(file: string): { generated: string; local: string } {
	const at = file.indexOf(`\n${LOCAL_MARKER}`);
	if (at < 0) return { generated: file, local: "" };
	return { generated: file.slice(0, at + 1).replace(/\n+$/, "\n"), local: file.slice(at + 1) };
}

// ---------------------------------------------------------------- mod hooks

/**
 * Line that starts the generated list of `--mod-*` hooks at the end of a styles file.
 * `bun run styles` rewrites the block below it; `--check` reports it when it has drifted.
 */
export const MOD_MARKER = "# ==== Mod hooks";

/**
 * The file without its mod-hook block. The block is the marker line and the comment lines under
 * it, and nothing else: cutting to the end of the file instead would delete whatever happens to
 * follow it, which is how a freshly scaffolded component lost its local section once.
 */
export function stripMods(file: string): string {
	const at = file.indexOf(`\n${MOD_MARKER}`);
	if (at < 0) return file;
	const lines = file.slice(at + 1).split("\n");
	let end = 0;
	// comment lines and blanks, but never another section's marker: the local section starts with
	// a comment too, and eating its marker would make the whole section look generated
	while (end < lines.length) {
		const line = lines[end]!;
		if (line.startsWith(LOCAL_MARKER)) break;
		if (!line.startsWith("#") && line.trim() !== "") break;
		end++;
	}
	const rest = lines.slice(end).join("\n");
	const head = `${file.slice(0, at).replace(/\n+$/, "")}\n`;
	return rest.trim() ? `${head}\n${rest}` : head;
}

/** Every `--mod-*` custom property a file reads, in name order. */
export function modHooks(file: string): string[] {
	const names = new Set<string>();
	for (const [, name] of stripMods(file).matchAll(/var\(\s*(--mod-[a-zA-Z0-9-]+)/g)) names.add(name!);
	return [...names].sort();
}

const squash = (name: string) => name.replace(/-/g, "");

/**
 * Every component name a hook could belong to: Spectrum's own (COMPONENT_TOKEN_PREFIXES) plus
 * the directories under src/components, since a component simba has written itself — icon —
 * is not in Spectrum's list.
 */
function componentNames(): string[] {
	let dirs: string[] = [];
	try {
		dirs = readdirSync(join(root, "src/components"), { withFileTypes: true })
			.filter((entry) => entry.isDirectory())
			.map((entry) => entry.name);
	} catch {}
	return [...new Set([...COMPONENT_TOKEN_PREFIXES, ...dirs])];
}

/**
 * Sorts a file's hooks into the component's own, another component's, and the global ones
 * that stand for a global token (`--mod-animation-duration-100`). Spectrum is not consistent
 * about the hyphens in a component's own hooks (`--mod-actionbutton-…` beside
 * `--mod-progress-circle-…`), so the match ignores them.
 */
export function groupHooks(names: string[], component: string): Record<"own" | "other" | "global", string[]> {
	const others = componentNames().filter((prefix) => squash(prefix) !== squash(component));
	const out: Record<"own" | "other" | "global", string[]> = { own: [], other: [], global: [] };
	for (const name of names) {
		const rest = squash(name.slice("--mod-".length));
		if (component && rest.startsWith(squash(component))) out.own.push(name);
		else if (others.some((prefix) => rest.startsWith(squash(prefix)))) out.other.push(name);
		else out.global.push(name);
	}
	return out;
}

const WHY = [
	"# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every",
	"# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods",
	"# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.",
	"# Declaring them here with a value of their own would shadow those overrides, so this is a",
	"# list of what the file reads, not a declaration of it.",
];

/** The `# ==== Mod hooks` block for one component's styles file, or "" when it reads none. */
export function modBlock(file: string, component: string): string {
	const groups = groupHooks(modHooks(file), component);
	const lines = [`${MOD_MARKER} read by this file (generated by \`bun run styles\`) ====`, "#", ...WHY];
	const section = (title: string, names: string[]) => {
		if (!names.length) return;
		lines.push("#", `# ${title}`, ...names.map((name) => `#   ${name}`));
	};
	if (!groups.own.length && !groups.other.length && !groups.global.length) return "";
	section("Its own:", groups.own);
	section("Another component's, read through this one:", groups.other);
	section("Global, for a token of the same name (see theme/tokens.styles.imba):", groups.global);
	return `${lines.join("\n")}\n`;
}

/** The block for tokens.styles.imba: the global hooks every styles file in the library reads. */
export function globalModBlock(files: { path: string; text: string }[]): string {
	const names = new Set<string>();
	for (const { path, text } of files) {
		const component = /src\/components\/([^/]+)\//.exec(path)?.[1] ?? "";
		for (const name of groupHooks(modHooks(text), component).global) names.add(name);
	}
	if (!names.size) return "";
	return `${[
		`${MOD_MARKER} the components read (generated by \`bun run styles\`) ====`,
		"#",
		"# Each one stands for a token of the same name in this file: a component reads",
		"# var(--mod-animation-duration-100, var(--spectrum-animation-duration-100)), so setting the",
		"# --mod- form anywhere above the component retimes everything that reads it. Nothing",
		"# declares them — see a component's own block for why — so this is the list of the global",
		"# hooks the library honours.",
		"#",
		...[...names].sort().map((name) => `#   ${name}`),
	].join("\n")}\n`;
}

// ---------------------------------------------------------------- tokens

/**
 * Name prefixes of the tokens that belong to one Spectrum component (--spectrum-table-…,
 * --spectrum-slider-…). They're about a quarter of all tokens. Those of components simba
 * doesn't have are left out of tokens.styles.imba; the rest (colors, type, spacing, sizes,
 * …) are always kept, so an app's own CSS can use them. When a component's styles start
 * using its tokens, `bun run styles` brings them back.
 */
export const COMPONENT_TOKEN_PREFIXES = [
	"accordion",
	"action-bar",
	"action-button",
	"action-group",
	"alert-banner",
	"alert-dialog",
	"assestcard",
	"assetcard",
	"assetlist",
	"avatar",
	"badge",
	"breadcrumbs",
	"button",
	"calendar",
	"card",
	"checkbox",
	"coach-indicator",
	"coach-mark",
	"coachmark",
	"colorloupe",
	"colorwheel",
	"combo-box",
	"contextual-help",
	"datepicker",
	"dial",
	"dialog",
	"divider",
	"drop-zone",
	"dropindicator",
	"floating-action-button",
	"help-text",
	"illustrated-message",
	"logic-button",
	"menu-item",
	"meter",
	"pagination",
	"picker",
	"popover",
	"progress-bar",
	"progress-circle",
	"radio-button",
	"rating",
	"search-field",
	"side-navigation",
	"slider",
	"status-light",
	"steplist",
	"swatch",
	"switch",
	"tab-item",
	"table",
	"tag",
	"thumbnail",
	"toast",
	"tooltip",
	"tray",
	"treeview",
	"well",
];

const TOKEN_REF = /--spectrum-([a-z0-9-]+)/g;

function isComponentToken(name: string): boolean {
	return COMPONENT_TOKEN_PREFIXES.some((prefix) => name === prefix || name.startsWith(`${prefix}-`));
}

function filesUnder(dir: string): string[] {
	return readdirSync(dir, { recursive: true, encoding: "utf8" }).map((file) => join(dir, file));
}

/** Every --spectrum-* name the library uses outside the tokens file: Spectrum's styles and its own. */
function tokensInUse(tokensOut: string): Set<string> {
	const used = new Set<string>();
	const add = (text: string) => {
		for (const [, name] of text.matchAll(TOKEN_REF)) used.add(name!);
	};
	for (const source of SOURCES) if (!source.tokens) add(generate(source));
	for (const file of filesUnder(join(root, "src"))) {
		if (file === join(root, tokensOut) || !/\.(imba|ts|css)$/.test(file)) continue;
		const text = readFileSync(file, "utf8");
		// a style file's Spectrum part comes from generate() above, so it's counted as regenerated
		add(file.endsWith(".styles.imba") ? splitLocal(text).local : text);
	}
	return used;
}

/** Leaves out the declarations of component tokens nothing uses, directly or through another token. */
function trimTokens(imba: string, tokensOut: string): string {
	const DECL = /^\t--spectrum-([a-z0-9-]+): (.*)$/;
	const refs = new Map<string, Set<string>>();
	for (const line of imba.split("\n")) {
		const [, token, value] = DECL.exec(line) ?? [];
		if (!token || value === undefined) continue;
		const set = refs.get(token) ?? new Set<string>();
		for (const [, name] of value.matchAll(TOKEN_REF)) set.add(name!);
		refs.set(token, set);
	}
	// what the library uses, and every token the kept ones point to
	const keep = new Set<string>(tokensInUse(tokensOut));
	for (const name of refs.keys()) if (!isComponentToken(name)) keep.add(name);
	const queue = [...keep];
	while (queue.length) {
		for (const next of refs.get(queue.pop()!) ?? []) {
			if (!keep.has(next)) {
				keep.add(next);
				queue.push(next);
			}
		}
	}
	return imba
		.split("\n")
		.filter((line) => {
			const token = DECL.exec(line)?.[1];
			return !token || keep.has(token);
		})
		.join("\n");
}

/** The generated Spectrum part of a .styles.imba file. */
export function generate(source: StyleSource): string {
	const used = [{ package: source.package, files: source.files }, ...(source.with ?? [])];
	const parts: string[] = [];
	const credits: string[] = [];
	for (const entry of used) {
		const dir = packageDir(entry.package);
		const version = JSON.parse(readFileSync(join(dir, "package.json"), "utf8")).version;
		credits.push(`${entry.package}@${version} (${entry.files.join(", ")})`);
		for (const file of entry.files) {
			const css = readFileSync(join(dir, file), "utf8");
			const imba = source.tokens ? trimTokens(cssToImba(css), source.out) : cssToImba(css);
			parts.push(`# ---- ${entry.package}/${file}\n\n${imba}`);
		}
	}
	return `# ${source.title}
#
# Copied from ${credits.join(",\n# ")} and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with \`bun run styles\` after
# updating the package instead of editing this part. A component's own rules go in the
# "${LOCAL_MARKER}" section at the end, if the file has one: regenerating keeps it.${
		source.tokens
			? "\n#\n# Tokens of Spectrum components simba doesn't have yet are left out (COMPONENT_TOKEN_PREFIXES\n# in tools/spectrum-to-imba.ts); `bun run styles` adds them once a component uses them."
			: ""
	}
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

${parts.join("\n")}`.replace(/\n+$/, "\n");
}

if (import.meta.main) {
	const check = process.argv.includes("--check");
	let stale = 0;
	for (const source of SOURCES) {
		const path = join(root, source.out);
		let current = "";
		try {
			current = readFileSync(path, "utf8");
		} catch {}
		// the mod-hook block at the end is rewritten by the pass below, not kept as local styles
		const { generated, local } = splitLocal(stripMods(current));
		const spectrum = generate(source);
		if (generated === spectrum) continue;
		const next = local ? `${spectrum}\n${local}` : spectrum;
		if (check) {
			stale++;
			console.error(`${relative(root, path)} is out of date — run \`bun run styles\``);
		} else {
			writeFileSync(path, next);
			console.log(`wrote ${relative(root, path)} (${Math.round(next.length / 1024)} KB)`);
		}
	}
	// the hooks a file reads can come from its local section as much as from Spectrum's CSS, so
	// the list at its end is written after the part above it is up to date
	const styleFiles = filesUnder(join(root, "src"))
		.filter((file) => file.endsWith(".styles.imba"))
		.map((path) => ({ path, text: readFileSync(path, "utf8") }));
	const tokensPath = join(root, SOURCES.find((source) => source.tokens)?.out ?? "");
	for (const file of styleFiles) {
		const component = /src\/components\/([^/]+)\//.exec(file.path)?.[1] ?? "";
		const block =
			file.path === tokensPath
				? globalModBlock(styleFiles.filter((other) => other.path !== tokensPath))
				: modBlock(file.text, component);
		const body = stripMods(file.text);
		const next = block ? `${body}\n${block}` : body;
		if (next === file.text) continue;
		if (check) {
			stale++;
			console.error(`${relative(root, file.path)} mod hooks are out of date — run \`bun run styles\``);
		} else {
			writeFileSync(file.path, next);
			console.log(`wrote mod hooks in ${relative(root, file.path)}`);
		}
	}
	if (stale) process.exit(1);
	if (check) console.log("spectrum styles: up to date");
}
