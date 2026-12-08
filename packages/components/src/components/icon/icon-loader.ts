/**
 * Loads Spectrum workflow icons (@adobe/spectrum-css-workflow-icons, 20px set) by name
 * from the server (`/icons/<Name>.svg`, see server.ts) and caches them.
 *
 * Fill attributes are removed so the icon takes `fill: currentColor` from
 * .spectrum-Icon and follows the button's content color in every state and theme.
 */

export interface IconData {
	viewBox: string;
	body: string;
}

const cache = new Map<string, Promise<IconData | null>>();
let names: Promise<string[]> | null = null;
let baseUrl = "/icons";

/** Where icons are fetched from (default "/icons"). */
export function setIconBaseUrl(url: string) {
	baseUrl = url.replace(/\/$/, "");
	cache.clear();
	names = null;
}

export function isIconName(name: unknown): name is string {
	return typeof name === "string" && /^[A-Za-z0-9]+$/.test(name);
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
]);

/** An attribute value as written, or null where it must go (scripts, outside links, colors). */
function keepAttribute(name: string, value: string): boolean {
	if (!ATTRIBUTES.has(name)) return false;
	// fills follow currentColor (see above); "none" is part of the shape
	if ((name === "fill" || name === "stroke") && value !== "none") return false;
	// references only inside the icon: url(#clip)
	if (/url\(/i.test(value) && !/^url\(#[\w-]+\)$/i.test(value.trim())) return false;
	return !/[<>]|javascript:|expression\(/i.test(value);
}

/** Rebuilds one tag from its allowed parts, or "" when the element isn't allowed. */
function cleanTag(closing: string, name: string, rest: string): string {
	const element = name.toLowerCase();
	if (!ELEMENTS.has(element)) return "";
	if (closing) return `</${name}>`;
	const attrs: string[] = [];
	for (const m of rest.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
		const written = m[1] ?? "";
		const value = m[2] ?? m[3] ?? "";
		if (keepAttribute(written.toLowerCase(), value)) attrs.push(` ${written}="${value.replace(/"/g, "&quot;")}"`);
	}
	return `<${name}${attrs.join("")}${/\/\s*$/.test(rest) ? "/" : ""}>`;
}

/**
 * The viewBox and inner markup of an SVG, cleaned for `innerHTML`: only drawing elements
 * and their geometry/paint attributes survive (an allowlist, so event handlers in any
 * quoting, `javascript:` links, <foreignObject>, <use href> and the like are gone), and
 * colors are removed so the icon is drawn in currentColor.
 */
export function parseSvg(svg: string): IconData | null {
	const open = /<svg\b[^>]*>/i.exec(svg);
	const close = svg.lastIndexOf("</svg>");
	if (!open || close < 0) return null;
	const viewBox = /viewBox\s*=\s*["']([\d.\s,-]+)["']/i.exec(open[0])?.[1] ?? "0 0 20 20";
	const body = svg
		.slice(open.index + open[0].length, close)
		.replace(/<!--[\s\S]*?-->/g, "")
		.replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, "")
		.replace(DROP_WITH_CONTENT, "")
		.replace(/<(\/?)([a-zA-Z][\w:-]*)([^>]*)>/g, (_, closing: string, name: string, rest: string) =>
			cleanTag(closing, name, rest),
		)
		// text between tags is whitespace in an icon; anything else is dropped
		.replace(/>[^<]+</g, "><")
		.trim();
	return { viewBox, body };
}

/** Starts loading icons that will be needed soon, so they don't pop in late. */
export function preloadIcons(names: string[]): void {
	for (const name of names) void loadIcon(name);
}

export function loadIcon(name: string): Promise<IconData | null> {
	if (!isIconName(name)) return Promise.resolve(null);
	let entry = cache.get(name);
	if (!entry) {
		entry = globalThis
			.fetch(`${baseUrl}/${name}.svg`)
			.then((res) => (res.ok ? res.text() : ""))
			.then((svg) => (svg ? parseSvg(svg) : null))
			.catch(() => {
				cache.delete(name); // a network error: try again next time
				return null;
			});
		cache.set(name, entry);
	}
	return entry;
}

/** All icon names the server offers (for pickers). */
export function loadIconNames(): Promise<string[]> {
	names ||= globalThis
		.fetch(`${baseUrl}/index.json`)
		.then((res) => (res.ok ? res.json() : []))
		.catch(() => {
			names = null; // a network error: try again next time
			return [];
		});
	return names;
}
