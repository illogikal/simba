/**
 * Keeps the icons a site uses on its own server: a read-through cache in front of jsDelivr for
 * the sets in simba/icon-sets. The first request for an icon fetches it from the CDN and writes
 * a copy to disk; every later one, from any visitor, is served from the copy. A set's list of
 * names (`<set>/index.json`, for pickers) is worked out from jsDelivr's file listing once and
 * kept the same way. So a site still fetches only the icons it draws, and after the first visit
 * doesn't depend on a third party being up to draw them.
 *
 * On the server (Bun, Node 18+, Deno — anything with `fetch` and node:fs):
 *
 *   import { iconCache } from 'simba/icon-cache'
 *   const icons = iconCache({ dir: './.icon-cache' })
 *   Bun.serve({ async fetch(request) { return (await icons(request)) ?? app(request) } })
 *
 * and in the page:
 *
 *   registerIconSets({ baseUrl: '/icon-sets' })
 *
 * The handler answers only paths under its `prefix` (default `/icon-sets`) and returns null for
 * everything else, so it goes in front of whatever the server already does. Only the sets'
 * own SVGs and listings are fetched, at the versions simba/icon-sets names, and a name can only
 * be letters, digits, `-`, `_` and folders: nothing a visitor writes reaches the CDN as anything
 * else, and nothing is written outside `dir`.
 */
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, join, normalize, resolve, sep } from "node:path";
import { ICON_SETS, type IconSet, type IconSetName, iconSetCdn, iconSetNames } from "./icon-sets";

export interface IconCacheOptions {
	/** The folder the copies are kept in. Created when needed. */
	dir: string;
	/** The path the handler answers under. Default `/icon-sets`, which `registerIconSets` takes as `baseUrl`. */
	prefix?: string;
	/** Which sets to serve. Default all of them. */
	sets?: IconSetName[];
	/** How long a browser may keep an icon, in seconds. Default a day. */
	maxAge?: number;
	/** The fetch to reach the CDN with. Default the global one; a test passes its own. */
	fetch?: typeof globalThis.fetch;
}

/** The largest SVG kept: the biggest in these sets is a few tens of kilobytes. */
const MOST_BYTES = 512 * 1024;
const ICON_PATH = /^[\w-]+(?:\/[\w-]+)*\.svg$/;

export type IconCacheHandler = (request: Request | URL | string) => Promise<Response | null>;

export function iconCache(options: IconCacheOptions): IconCacheHandler {
	const dir = resolve(options.dir);
	const prefix = (options.prefix ?? "/icon-sets").replace(/\/$/, "");
	const doFetch = options.fetch ?? globalThis.fetch;
	const maxAge = options.maxAge ?? 86400;
	const sets = new Map<string, IconSet>(
		(options.sets ?? (Object.keys(ICON_SETS) as IconSetName[])).map((key) => [ICON_SETS[key].name, ICON_SETS[key]]),
	);
	// one fetch per file however many visitors ask for it at once
	const inFlight = new Map<string, Promise<string | null>>();

	function inside(rel: string): string | null {
		const target = normalize(join(dir, rel));
		return target.startsWith(dir + sep) ? target : null;
	}

	async function keep(file: string, text: string): Promise<void> {
		await mkdir(dirname(file), { recursive: true });
		// written beside and renamed into place, so a visitor never reads half a file
		const part = `${file}.${process.pid}.${Date.now()}.part`;
		await writeFile(part, text);
		await rename(part, file);
	}

	async function read(file: string): Promise<string | null> {
		try {
			return await readFile(file, "utf8");
		} catch {
			return null;
		}
	}

	async function once(key: string, work: () => Promise<string | null>): Promise<string | null> {
		let running = inFlight.get(key);
		if (!running) {
			running = work().finally(() => inFlight.delete(key));
			inFlight.set(key, running);
		}
		return running;
	}

	async function icon(set: IconSet, path: string, file: string): Promise<string | null> {
		const kept = await read(file);
		if (kept != null) return kept;
		return once(file, async () => {
			const res = await doFetch(`${iconSetCdn(set)}/${path}`).catch(() => null);
			if (!res?.ok) return null;
			const text = await res.text();
			// only what looks like a drawing is kept; anything else (an error page) is passed over
			if (text.length > MOST_BYTES || !/<svg[\s>]/i.test(text)) return null;
			await keep(file, text);
			return text;
		});
	}

	async function names(set: IconSet, file: string): Promise<string | null> {
		const kept = await read(file);
		if (kept != null) return kept;
		return once(file, async () => {
			const url = `https://data.jsdelivr.com/v1/packages/npm/${set.package}@${set.version}?structure=flat`;
			const res = await doFetch(url).catch(() => null);
			if (!res?.ok) return null;
			const listing = (await res.json().catch(() => null)) as { files?: { name?: string }[] } | null;
			const folder = `/${set.path}/`;
			const files = (listing?.files ?? [])
				.map((f) => f.name ?? "")
				.filter((name) => name.startsWith(folder))
				.map((name) => name.slice(folder.length));
			const list = iconSetNames(set, files);
			if (!list.length) return null;
			const text = JSON.stringify(list);
			await keep(file, text);
			return text;
		});
	}

	return async (request) => {
		const url =
			typeof request === "string"
				? new URL(request, "http://x")
				: request instanceof URL
					? request
					: new URL(request.url);
		if (!url.pathname.startsWith(`${prefix}/`)) return null;
		const match = /^([\w-]+)\/(.+)$/.exec(url.pathname.slice(prefix.length + 1));
		const set = match ? sets.get(match[1] ?? "") : undefined;
		if (!match || !set) return new Response("Unknown icon set", { status: 404 });
		const rest = match[2] ?? "";
		if (rest === "index.json") {
			const file = inside(join(set.name, "index.json"));
			const text = file ? await names(set, file) : null;
			if (text == null) return new Response("No names for this set", { status: 502 });
			return new Response(text, {
				headers: { "content-type": "application/json", "cache-control": `public, max-age=${maxAge}` },
			});
		}
		const file = ICON_PATH.test(rest) ? inside(join(set.name, rest)) : null;
		if (!file) return new Response("Unknown icon", { status: 404 });
		const text = await icon(set, rest, file);
		if (text == null) return new Response("Unknown icon", { status: 404 });
		return new Response(text, {
			headers: { "content-type": "image/svg+xml", "cache-control": `public, max-age=${maxAge}` },
		});
	};
}
