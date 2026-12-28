/**
 * The sanitiser every icon pack runs its SVG through, and `scopeIds`, which gives each copy of a
 * drawing on the page ids of its own. Kept apart from icon-loader.ts, which registers the
 * Spectrum pack as it loads: lib/icon-packs.ts needs this file, and importing it through the
 * loader made a cycle — a server importing simba/icon-sets (or simba/icon-cache) first crashed
 * with "Cannot access 'packs' before initialization". This file imports nothing.
 */

export interface IconData {
	viewBox: string;
	body: string;
}

/** The drawing elements an icon may contain; anything else is dropped with its content. */
const ELEMENTS = new Set([
	"g",
	"path",
	"circle",
	"ellipse",
	"line",
	"polyline",
	"polygon",
	"rect",
	"defs",
	"lineargradient",
	"radialgradient",
	"stop",
	"clippath",
	"mask",
	"title",
	"desc",
	// a shape drawn again from the icon's own defs (`href="#a"` only, see keepAttribute):
	// flags repeat their stars this way
	"use",
]);
/** Elements whose content is code or foreign markup: dropped whole. */
const DROP_WITH_CONTENT = /<(script|style|foreignObject|iframe|object|embed)\b[\s\S]*?<\/\1\s*>/gi;
/** The attributes kept on those elements; `fill`/`stroke` only as "none" (see below). */
const ATTRIBUTES = new Set([
	"d",
	"cx",
	"cy",
	"r",
	"rx",
	"ry",
	"fx",
	"fy",
	"x",
	"y",
	"x1",
	"y1",
	"x2",
	"y2",
	"width",
	"height",
	"points",
	"transform",
	"opacity",
	"fill-opacity",
	"fill-rule",
	"clip-rule",
	"stroke-width",
	"stroke-linecap",
	"stroke-linejoin",
	"stroke-miterlimit",
	"stroke-opacity",
	"offset",
	"stop-color",
	"stop-opacity",
	"gradientunits",
	"gradienttransform",
	"id",
	"clip-path",
	"mask",
	"fill",
	"stroke",
	"stroke-dasharray",
	"stroke-dashoffset",
	"href",
	"xlink:href",
]);

/** A color as an icon may write it: a hex, rgb()/hsl(), or a color's name. */
const COLOR = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\([\d\s.,%]+\)|[a-z]+)$/i;

/**
 * An attribute value as written, or null where it must go (scripts, outside links, colors).
 * `colors` keeps an icon's own fills and strokes, for a pack whose drawings are pictures in
 * their own colors (flags) rather than marks in the text's.
 */
function keepAttribute(name: string, value: string, colors = false): boolean {
	if (!ATTRIBUTES.has(name)) return false;
	// a <use> may only point inside the icon
	if (name === "href" || name === "xlink:href") return /^#[\w-]+$/.test(value.trim());
	// fills follow currentColor (see above); "none" is part of the shape, and currentColor is
	// what a stroked set (Lucide, Tabler) writes to say "the text's color"
	if (name === "fill" || name === "stroke") {
		const v = value.trim();
		const keep = /^(none|currentColor)$/i.test(v) || (colors && (COLOR.test(v) || /^url\(#[\w-]+\)$/i.test(v)));
		if (!keep) return false;
	}
	// references only inside the icon: url(#clip)
	if (/url\(/i.test(value) && !/^url\(#[\w-]+\)$/i.test(value.trim())) return false;
	return !/[<>]|javascript:|expression\(/i.test(value);
}

/** Rebuilds one tag from its allowed parts, or "" when the element isn't allowed. */
function cleanTag(closing: string, name: string, rest: string, colors = false): string {
	const element = name.toLowerCase();
	if (!ELEMENTS.has(element)) return "";
	if (closing) return `</${name}>`;
	const attrs: string[] = [];
	for (const m of rest.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
		const written = m[1] ?? "";
		const value = m[2] ?? m[3] ?? "";
		if (keepAttribute(written.toLowerCase(), value, colors))
			attrs.push(` ${written}="${value.replace(/"/g, "&quot;")}"`);
	}
	// a <use> left pointing nowhere (its outside link dropped) is dropped with it
	if (element === "use" && !attrs.some((a) => /\shref=|\sxlink:href=/.test(a))) return "";
	return `<${name}${attrs.join("")}${/\/\s*$/.test(rest) ? "/" : ""}>`;
}

/**
 * The viewBox and inner markup of an SVG, cleaned for `innerHTML`: only drawing elements
 * and their geometry/paint attributes survive (an allowlist, so event handlers in any
 * quoting, `javascript:` links, <foreignObject>, a <use> pointing outside the icon and the like
 * are gone), and colors are removed so the icon is drawn in currentColor — unless `colors`.
 */
export interface ParseOptions {
	/** Keep the drawing's own fills and strokes (a flag) instead of the text's color. */
	colors?: boolean;
	/**
	 * Put this before every id in the drawing, and every reference to one. Two different
	 * drawings on one page that both call a gradient `a` would otherwise share the first one:
	 * flag-icons' files all do.
	 */
	ids?: string;
}

export function parseSvg(svg: string, options: ParseOptions = {}): IconData | null {
	const colors = !!options.colors;
	const open = /<svg\b[^>]*>/i.exec(svg);
	const close = svg.lastIndexOf("</svg>");
	if (!open || close < 0) return null;
	const viewBox = /viewBox\s*=\s*["']([\d.\s,-]+)["']/i.exec(open[0])?.[1] ?? "0 0 20 20";
	// What the <svg> itself says about painting, which a line-drawn set relies on: Lucide and
	// Tabler put `fill="none" stroke="currentColor" stroke-width="2"` there and nothing on the
	// paths. Kept on a group around the drawing, through the same allowlist; without it their
	// icons were filled shapes with no outline.
	const paint = [
		...open[0].matchAll(
			/\s(fill|stroke|stroke-width|stroke-linecap|stroke-linejoin|fill-rule)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi,
		),
	]
		.map((m) => [(m[1] ?? "").toLowerCase(), m[2] ?? m[3] ?? ""] as const)
		.filter(([name, value]) => keepAttribute(name, value, colors))
		.map(([name, value]) => ` ${name}="${value.replace(/"/g, "&quot;")}"`)
		.join("");
	const drawing = svg
		.slice(open.index + open[0].length, close)
		.replace(/<!--[\s\S]*?-->/g, "")
		.replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, "")
		.replace(DROP_WITH_CONTENT, "")
		.replace(/<(\/?)([a-zA-Z][\w:-]*)([^>]*)>/g, (_, closing: string, name: string, rest: string) =>
			cleanTag(closing, name, rest, colors),
		)
		// text between tags is whitespace in an icon; anything else is dropped
		.replace(/>[^<]+</g, "><")
		.trim();
	let body = paint ? `<g${paint}>${drawing}</g>` : drawing;
	if (options.ids) body = scopeIds(body, options.ids);
	return { viewBox, body };
}

/**
 * Puts `prefix` before every id in a drawing and every reference to one: `url(#a)`, `href="#a"`,
 * and a SMIL timing such as `begin="0;spinner_tKsu.end-0.5s"`. The Icon does this per copy on the
 * page, so two of the same spinner or flag don't share ids — a page with duplicate ids is invalid,
 * and one spinner's animations would start the other's.
 */
export function scopeIds(body: string, prefix: string): string {
	if (!body.includes(' id="')) return body;
	const p = prefix.replace(/[^\w-]/g, "-");
	const ids = new Set([...body.matchAll(/\sid="([\w-]+)"/g)].map((m) => m[1]));
	return body
		.replace(/\sid="([\w-]+)"/g, ` id="${p}-$1"`)
		.replace(/url\(#([\w-]+)\)/g, (all, id: string) => (ids.has(id) ? `url(#${p}-${id})` : all))
		.replace(/(href)="#([\w-]+)"/g, (all, attr: string, id: string) => (ids.has(id) ? `${attr}="#${p}-${id}"` : all))
		.replace(/\s(begin|end)="([^"]*)"/g, (_, attr: string, value: string) => {
			const timed = value.replace(
				/(^|[;\s])([\w-]+)\.(begin|end|repeat)\b/g,
				(all, lead: string, id: string, event: string) => (ids.has(id) ? `${lead}${p}-${id}.${event}` : all),
			);
			return ` ${attr}="${timed}"`;
		});
}
