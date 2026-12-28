/**
 * Text edited on the page, and how it gets back into `locales/*.ts`.
 *
 * The shape is the theme studio's, deliberately: the locale files are the base, the store holds
 * only what was edited, a lookup prefers the edit, and an exporter writes the edits back out. What
 * the store does **not** hold is the languages themselves — `locales/en.ts` is 223 KB as JSON, and
 * five of those in a snapshot would be written to storage on every change. i18n-js keeps the one
 * copy and does the formatting; the store says which language is current and what has been edited.
 */

/**
 * A short, stable hash of the text an edit was made against — FNV-1a, in hex.
 *
 * Not a checksum against tampering; it answers one question. Someone translates a string, the
 * English later changes, and the translation now describes something the page no longer says. The
 * hash is how that is noticed: a stored hash that no longer matches the source means the edit was
 * written against text that has since moved. gettext calls such an entry fuzzy.
 */
export function hashSource(text: string): string {
	let hash = 0x811c9dc5;
	for (let at = 0; at < text.length; at++) {
		hash ^= text.charCodeAt(at);
		// the FNV prime, as shifts, so this stays in 32 bits without a bigint
		hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
	}
	return (hash >>> 0).toString(16).padStart(8, "0");
}

/** How an override is keyed in the store: one flat map rather than a map per language. */
export function overrideKey(locale: string, key: string): string {
	return `${locale}\u0000${key}`;
}

/** The locale and key an override key was made from. */
export function fromOverrideKey(stored: string): { locale: string; key: string } {
	const at = stored.indexOf("\u0000");
	return at < 0 ? { locale: "", key: stored } : { locale: stored.slice(0, at), key: stored.slice(at + 1) };
}

/** An edited string, as the store keeps it. */
export interface Override {
	locale: string;
	key: string;
	value: string;
	/** `hashSource` of the text this was written against, for the staleness check above. */
	source: string;
	createdAt: number;
	updatedAt: number;
}

/**
 * Every string in a messages tree, by the dotted key `t` takes.
 *
 * The inverse of `nest` plus `merge`, and the shape anything listing the strings wants: 3,986 rows
 * to filter and edit, rather than a tree to walk. `locale-check` had its own copy of this as
 * `leaves`, which returned the keys and threw the values away.
 */
export function flatten(node: unknown, at = "", into = new Map<string, string>()): Map<string, string> {
	for (const [key, value] of Object.entries(node as Record<string, unknown>)) {
		const path = at ? `${at}.${key}` : key;
		if (typeof value === "string") into.set(path, value);
		else if (value && typeof value === "object") flatten(value, path, into);
	}
	return into;
}

/** A dotted key (`app.home.description`) as the nested object a locale file is. */
export function nest(key: string, value: string): Record<string, unknown> {
	const parts = key.split(".");
	const out: Record<string, unknown> = {};
	let at = out;
	for (let i = 0; i < parts.length - 1; i++) {
		const next: Record<string, unknown> = {};
		at[parts[i] as string] = next;
		at = next;
	}
	at[parts[parts.length - 1] as string] = value;
	return out;
}

/** Merges `b` into `a`, in place, so several nested keys become one object. */
export function merge(a: Record<string, unknown>, b: Record<string, unknown>): Record<string, unknown> {
	for (const [key, value] of Object.entries(b)) {
		const had = a[key];
		if (had && value && typeof had === "object" && typeof value === "object") {
			merge(had as Record<string, unknown>, value as Record<string, unknown>);
		} else {
			a[key] = value;
		}
	}
	return a;
}

/** Every override of one language, as the nested object i18n-js stores and a locale file holds. */
export function asMessages(overrides: Override[]): Record<string, unknown> {
	const out: Record<string, unknown> = {};
	for (const override of overrides) merge(out, nest(override.key, override.value));
	return out;
}

const DAY = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit" });

/** A time for a file comment, or '' for a time that was never set. */
export function asTime(at: number): string {
	if (!at) return "";
	const when = new Date(at);
	return `${DAY.format(when)} ${when.toISOString().slice(11, 16)} UTC`;
}
