/**
 * Where icons come from.
 *
 * An icon pack is a named set of drawings a page can ask for: Spectrum's workflow icons, a
 * company's own library, a handful of marks compiled into an app. Packs are registered at
 * runtime, so nothing in this library decides which icons exist — `<Icon name='Edit'>` asks the
 * default pack, and `<Icon name='acme:Rocket'>` asks the one called `acme`.
 *
 *   registerIconPack(urlIconPack({ name: 'acme', baseUrl: 'https://icons.acme.com' }))
 *   <Icon name='acme:Rocket'>
 *
 * Four kinds come with the library, and anything that answers `load(name, size)` is a pack:
 *
 * - `urlIconPack` — one small request per icon, deduplicated and cached. This is the default
 *   way, and the cheapest for a large library: a page that draws six icons fetches six files
 *   of a few hundred bytes each, and the browser keeps them.
 * - `inlineIconPack` — drawings compiled into the app. No request at all, which is right for
 *   the handful a page needs before anything else can be drawn.
 * - `spriteIconPack` — one request for a whole set, as the JSON this library writes or as an
 *   SVG sprite of `<symbol>` elements. One round trip, but the page pays for every icon in it,
 *   so it suits a small curated set rather than a library of thousands.
 * - `symbolIconPack` — the `<symbol>` elements already in the page, for an app that inlines a
 *   sprite in its HTML.
 *
 * A pack is asked for a size as well as a name, because some sets draw an icon differently at
 * 18px and at 24px rather than scaling one drawing. A pack that has one drawing ignores it.
 */

import { parseSvg } from "../components/icon/icon-loader";

export interface IconData {
	viewBox: string;
	body: string;
}

export interface IconPack {
	/** What a page calls this pack: the part before the colon in `acme:Rocket`. */
	name: string;
	/** The drawing for a name, or null when the pack hasn't got it. */
	load(name: string, size?: number): Promise<IconData | null> | IconData | null;
	/** Every name the pack can draw, where it can say. */
	names?(): Promise<string[]> | string[];
}

const packs = new Map<string, IconPack>();
let fallback = "spectrum";

/** Adds a pack, replacing one of the same name. */
export function registerIconPack(pack: IconPack): void {
	packs.set(pack.name, pack);
}

export function unregisterIconPack(name: string): void {
	packs.delete(name);
}

/** Which pack an unprefixed name goes to. */
export function setDefaultIconPack(name: string): void {
	fallback = name;
}

export function defaultIconPack(): string {
	return fallback;
}

export function iconPacks(): string[] {
	return [...packs.keys()];
}

export function getIconPack(name: string): IconPack | null {
	return packs.get(name) ?? null;
}

/** Splits `acme:Rocket` into its pack and its name; an unprefixed name goes to the default. */
export function splitIconName(name: string): { pack: string; icon: string } {
	const at = name.indexOf(":");
	if (at < 0) return { pack: fallback, icon: name };
	return { pack: name.slice(0, at), icon: name.slice(at + 1) };
}

/** A name a pack can be asked for: letters, digits, `_`, `-`, and one `:` for the pack. */
export function isIconName(name: unknown): name is string {
	return typeof name === "string" && /^(?:[A-Za-z0-9_-]+:)?[A-Za-z0-9_-]+$/.test(name);
}

/**
 * One request per icon, deduplicated and cached for as long as the page lives.
 *
 * `file` says where an icon sits under `baseUrl`; the default is `<Name>.svg`. A set that draws
 * an icon differently at more than one size gives those sizes, and the nearest one that is not
 * smaller than what was asked for is used: `sizes: [18, 24]` fetches `18/Edit.svg` for a small
 * icon and `24/Edit.svg` for a large one.
 */
export function urlIconPack(options: {
	name: string;
	baseUrl: string;
	file?: (icon: string, size: number) => string;
	sizes?: number[];
	/** Where the pack's list of names lives, for pickers. Default `index.json`. */
	index?: string;
	/**
	 * The drawings keep their own colors (flags, logos) instead of taking the text's, and each
	 * one's ids are made its own, so two on a page can't borrow each other's gradients.
	 */
	colors?: boolean;
}): IconPack {
	const base = options.baseUrl.replace(/\/$/, "");
	const sizes = options.sizes?.slice().sort((a, b) => a - b);
	const cache = new Map<string, Promise<IconData | null>>();
	let names: Promise<string[]> | null = null;

	const pick = (size: number) => {
		if (!sizes || sizes.length === 0) return 0;
		return sizes.find((step) => step >= size) ?? sizes[sizes.length - 1];
	};

	const where = (icon: string, size: number) => {
		if (options.file) return options.file(icon, size);
		const step = pick(size);
		return step ? `${step}/${icon}.svg` : `${icon}.svg`;
	};

	return {
		name: options.name,
		load(icon, size = 0) {
			const path = where(icon, size);
			let entry = cache.get(path);
			if (!entry) {
				entry = globalThis
					.fetch(`${base}/${path}`)
					.then((res) => (res.ok ? res.text() : ""))
					.then((svg) =>
						svg ? parseSvg(svg, options.colors ? { colors: true, ids: `${options.name}-${icon}` } : {}) : null,
					)
					.catch(() => {
						cache.delete(path); // a network error: try again next time
						return null;
					});
				cache.set(path, entry);
			}
			return entry;
		},
		names() {
			names ||= globalThis
				.fetch(`${base}/${options.index ?? "index.json"}`)
				.then((res) => (res.ok ? res.json() : []))
				.then((list) => (Array.isArray(list) ? (list as string[]) : []))
				.catch(() => {
					names = null;
					return [];
				});
			return names;
		},
	};
}

/**
 * Drawings compiled into the app: no request, ever. Each icon is either the data itself or the
 * whole SVG as text, which is read once and kept.
 */
export function inlineIconPack(options: { name: string; icons: Record<string, IconData | string> }): IconPack {
	const parsed = new Map<string, IconData | null>();
	return {
		name: options.name,
		load(icon) {
			if (parsed.has(icon)) return parsed.get(icon) ?? null;
			const given = options.icons[icon];
			const data = typeof given === "string" ? parseSvg(given) : (given ?? null);
			parsed.set(icon, data);
			return data;
		},
		names() {
			return Object.keys(options.icons);
		},
	};
}

/**
 * One request for a whole set: either the JSON this library writes (a map of name to drawing)
 * or an SVG sprite, whose `<symbol id="…">` elements are read by name. Every icon in the file
 * is paid for, so this suits a small set an app knows it will draw.
 */
export function spriteIconPack(options: { name: string; url: string; prefix?: string }): IconPack {
	const prefix = options.prefix ?? "";
	let sheet: Promise<Record<string, IconData>> | null = null;

	const read = () => {
		sheet ||= globalThis
			.fetch(options.url)
			.then((res) => (res.ok ? res.text() : ""))
			.then((text) => {
				if (!text) return {};
				const trimmed = text.trim();
				if (trimmed.startsWith("{")) {
					const given = JSON.parse(trimmed) as Record<string, IconData | string>;
					const icons: Record<string, IconData> = {};
					for (const [icon, value] of Object.entries(given)) {
						const data = typeof value === "string" ? parseSvg(value) : value;
						if (data) icons[icon] = data;
					}
					return icons;
				}
				return readSymbols(trimmed, prefix);
			})
			.catch(() => {
				sheet = null;
				return {};
			});
		return sheet;
	};

	return {
		name: options.name,
		async load(icon) {
			return (await read())[icon] ?? null;
		},
		async names() {
			return Object.keys(await read());
		},
	};
}

/** Every `<symbol id="…">` in a sprite, as drawings, with `prefix` taken off each name. */
function readSymbols(text: string, prefix: string): Record<string, IconData> {
	const icons: Record<string, IconData> = {};
	for (const match of text.matchAll(/<symbol\b([^>]*)>([\s\S]*?)<\/symbol>/gi)) {
		const attrs = match[1] ?? "";
		const id = /\bid\s*=\s*["']([^"']+)["']/i.exec(attrs)?.[1];
		if (!id?.startsWith(prefix)) continue;
		const data = parseSvg(`<svg ${attrs}>${match[2] ?? ""}</svg>`);
		if (data) icons[id.slice(prefix.length)] = data;
	}
	return icons;
}

/**
 * The sprite already in the page: an app that inlines `<symbol id="icon-Rocket">` elements in
 * its HTML can draw them by name without another request.
 */
export function symbolIconPack(options: { name: string; prefix?: string }): IconPack {
	const prefix = options.prefix ?? "";
	return {
		name: options.name,
		load(icon) {
			const element = globalThis.document?.getElementById(`${prefix}${icon}`);
			if (!element) return null;
			return parseSvg(`<svg viewBox="${element.getAttribute("viewBox") ?? ""}">${element.innerHTML}</svg>`);
		},
		names() {
			const found = globalThis.document?.querySelectorAll(`symbol[id^="${prefix}"]`) ?? [];
			return [...found].map((element) => element.id.slice(prefix.length));
		},
	};
}
