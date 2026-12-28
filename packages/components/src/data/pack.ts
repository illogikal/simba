/**
 * The shape every data pack takes, and the one function that turns a pack into the option string
 * a ComboBox reads.
 *
 * A pack is data, not a component. It holds the smallest thing that cannot be worked out at
 * runtime — usually a list of codes — and leaves everything that *can* be worked out to `Intl`:
 * names, in whatever language the page is in, for free and always current. A pack that ships
 * names in five languages is a pack that goes stale in five languages.
 *
 * Each pack is its own entry point (`@simba/components/data/countries`), so a page that wants a
 * state picker does not carry the airports. The icon packs next door work the same way, for the
 * same reason.
 */

/** How often the upstream data actually moves, which is what `bun run data:check` reports against. */
export type Cadence = "never" | "years" | "months" | "weeks";

/**
 * How a pack's drift can be noticed without asking the network. `Intl` carries CLDR, which the
 * browser updates, so for anything CLDR knows we can compare what we ship against what the
 * browser currently says and see the difference. "fixed" is for data that cannot drift —
 * the NATO alphabet, blood types, the SI definitions. "manual" is the honest admission that
 * nothing here can check it.
 */
export type CheckedBy =
	| "intl-region"
	| "intl-currency"
	| "intl-timezone"
	| "intl-unit"
	| "intl-language"
	| "intl-calendar"
	| "intl-numbering"
	| "intl-collation"
	| "fixed"
	| "manual";

/** Where a pack's data came from, when, and how to tell when it has gone off. */
export type DataSource = {
	/** Who publishes it: "ISO 3166-1 alpha-2", "IANA time zone database", "US Census NAICS". */
	readonly authority: string;
	/** Where to go and look, when `data:check` says it is time to. */
	readonly url: string;
	/** The upstream's own edition or release, where it has one. Empty where it does not. */
	readonly version: string;
	/** The day this pack was last brought in line with the authority (ISO date). */
	readonly retrieved: string;
	readonly cadence: Cadence;
	readonly checkedBy: CheckedBy;
	/** Anything a reader should know before trusting it — a licence, a caveat, a known gap. */
	readonly note?: string;
};

/** One row. `section` groups it under a heading; `disabled` draws it but will not let it be picked. */
export type Entry = {
	readonly value: string;
	readonly label: string;
	readonly section?: string;
	readonly disabled?: boolean;
	/** What the row sorts by, when not its label: a language shown as "Deutsch — German" sorts by German. */
	readonly sortKey?: string;
};

/**
 * Which language a pack that can name things in several names them in: the page's (`page`), each
 * thing's own (`own`: Deutsch, español, 日本語), or both (`both`: "Deutsch — German"). Only the
 * languages pack has anything to name in itself; the others take `page` whatever is asked.
 */
export const NAME_STYLES = ["page", "own", "both"] as const;
export type NameStyle = (typeof NAME_STYLES)[number];

export type PackOptions = {
	/** Which language to name things in. Defaults to the page's. */
	locale?: string;
	/** Keep only these, by value: "US,CA,MX" or ["US", "CA", "MX"]. */
	only?: string | readonly string[];
	/** Drop these, by value. Applied after `only`, so `except` always wins. */
	except?: string | readonly string[];
	/** Pin these to the top, in the order given, however the rest is sorted. */
	first?: string | readonly string[];
	/** Draw the pack's own headings. Off by default: a grouped list is taller than a flat one. */
	sections?: boolean;
	/** Sort by label in the locale's own order. On by default; off keeps the pack's order. */
	sort?: boolean;
	/** How a pack that can name things in themselves names them (see `NameStyle`). */
	names?: NameStyle;
};

const list = (v: string | readonly string[] | undefined): string[] =>
	v === undefined
		? []
		: Array.isArray(v)
			? [...v]
			: String(v)
					.split(",")
					.map((s) => s.trim())
					.filter(Boolean);

/**
 * The option string for a pack, filtered, sorted and grouped as asked.
 *
 * Always joined with newlines, never commas: `parseOptions` only treats commas as separators when
 * there is no newline in the string, and plenty of real labels have a comma in them — "Bonaire,
 * Sint Eustatius and Saba" would otherwise arrive as three countries.
 *
 * Sorting goes through `Intl.Collator` rather than `.sort()`, which compares UTF-16 code units and
 * would file Åland after Zimbabwe in Swedish and leave a Japanese list in code order.
 */
export function toOptions(entries: readonly Entry[], o: PackOptions = {}): string {
	const only = list(o.only);
	const except = list(o.except);
	const first = list(o.first);

	let rows = entries.slice();
	if (only.length) rows = rows.filter((e) => only.includes(e.value));
	if (except.length) rows = rows.filter((e) => !except.includes(e.value));

	const collator = new Intl.Collator(o.locale, { sensitivity: "base" });
	const sorted = (of: Entry[]) =>
		o.sort === false ? of : of.slice().sort((a, b) => collator.compare(a.sortKey ?? a.label, b.sortKey ?? b.label));

	// Pinned rows come out in the order they were asked for, not the order they sort in: a page
	// that writes `first='US,GB'` means US then GB. They are lifted clear of their sections too —
	// a row pinned to the top of the list is not in the middle of a group.
	const pinned = first.map((v) => rows.find((e) => e.value === v)).filter(Boolean) as Entry[];
	const rest = first.length ? rows.filter((e) => !first.includes(e.value)) : rows;

	const line = (e: Entry) => `${e.value}=${e.label}`;
	if (!o.sections) return [...pinned, ...sorted(rest)].map(line).join("\n");

	// Grouping happens before sorting, not after. Sorting the whole list first and then emitting a
	// heading whenever the section changes looks like it works and does not: the sort interleaves
	// the sections, so a heading comes back every time the order crosses into another one
	// ("Territories" twice, with California between). Collect the groups in the order their
	// sections first appear, sort inside each, and every heading is written once.
	const groups: { name: string; rows: Entry[] }[] = [];
	for (const e of rest) {
		const name = e.section ?? "";
		let group = groups.find((g) => g.name === name);
		if (!group) {
			group = { name, rows: [] };
			groups.push(group);
		}
		group.rows.push(e);
	}

	const out = pinned.map(line);
	for (const group of groups) {
		if (group.name) out.push(`[${group.name}]`);
		for (const e of sorted(group.rows)) out.push(line(e));
	}
	return out.join("\n");
}

/** The names a pack leaves to `Intl`: regions, languages, scripts and currencies. */
export function nameIn(
	kind: "region" | "language" | "script" | "currency" | "calendar",
	code: string,
	locale?: string,
): string {
	// `fallback: "none"` returns undefined for a code CLDR does not know, which is what the drift
	// test looks for. Here we fall back to the code so a picker never shows a blank row.
	const names = new Intl.DisplayNames(locale ? [locale] : undefined, { type: kind, fallback: "none" });
	return (names.of(code) as string | undefined) ?? code;
}
