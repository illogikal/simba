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

export function parseSvg(svg: string): IconData | null {
	const open = /<svg\b[^>]*>/i.exec(svg);
	const close = svg.lastIndexOf("</svg>");
	if (!open || close < 0) return null;
	const viewBox = /viewBox="([^"]+)"/i.exec(open[0])?.[1] ?? "0 0 20 20";
	const body = svg
		.slice(open.index + open[0].length, close)
		.replace(/\s(fill|stroke)="(?!none)[^"]*"/gi, "")
		.replace(/<script[\s\S]*?<\/script>/gi, "")
		.replace(/\son\w+="[^"]*"/gi, "")
		.trim();
	return { viewBox, body };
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
