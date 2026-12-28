/**
 * Icon sets beyond Spectrum's own, as packs: Lucide, Tabler and Phosphor, all free to use
 * (ISC, MIT, MIT), and lipis's country flags (MIT), 4:3 as `flags:gb` and square as
 * `flags-square:gb`, in their own colors. (The animated spinners are simba/spinners.)
 *
 *   import { registerIconSets } from 'simba/icon-sets'
 *   registerIconSets()                                  # all three, from the jsDelivr CDN
 *   registerIconSets({ baseUrl: '/icon-sets' })         # from your own server: /icon-sets/lucide/…
 *
 *   <Icon name='lucide:rocket'>
 *   <Icon name='tabler:rocket'>          <Icon name='tabler:rocket-filled'>
 *   <Icon name='phosphor:rocket'>        <Icon name='phosphor:rocket-bold'>   (-thin, -light, -fill, -duotone)
 *
 * Each icon is fetched on its own the first time a page draws it, and kept (lib/icon-packs.ts,
 * `urlIconPack`), so a page that uses six icons from a set of five thousand fetches six small
 * files. The names are the sets' own file names, which is what their sites search by.
 *
 * To keep the icons a site uses on its own server rather than asking the CDN each time, mount
 * simba/icon-cache there and register with `baseUrl`: the first request for an icon fetches it
 * from jsDelivr and keeps a copy; every later one is served from that copy.
 */
import { type IconPack, registerIconPack, urlIconPack } from "./icon-packs";

export interface IconSet {
	/** The pack's name: the part before the colon in `lucide:rocket`. */
	name: string;
	/** Where its drawings come from on npm, and the version these names were checked against. */
	package: string;
	version: string;
	/** The folder inside the package that holds the SVGs. */
	path: string;
	license: string;
	/** The file for an icon's name, inside `path`. */
	file(icon: string): string;
	/** Pictures in their own colors (flags), rather than marks in the text's. */
	colors?: boolean;
	/**
	 * The names a picker offers, from the set's files (paths inside `path`), when they aren't
	 * simply the files' names: Tabler's solid icons are `filled/rocket.svg`, named `rocket-filled`.
	 */
	names?(files: string[]): string[];
}

/** The names of a set's icons from its files, the way its pack reads them (`IconSet.names`). */
export function iconSetNames(set: IconSet, files: string[]): string[] {
	const svgs = files.filter((f) => f.endsWith(".svg"));
	const names = set.names ? set.names(svgs) : svgs.map((f) => (f.split("/").pop() ?? "").slice(0, -4));
	return [...new Set(names)].filter(Boolean).sort();
}

/**
 * Codes in the dialing-code list that flag-icons files under their parent: Ascension and
 * Tristan da Cunha are parts of Saint Helena, `sh-ac` and `sh-ta`.
 */
const FLAG_FILES: Record<string, string> = { ac: "sh-ac", ta: "sh-ta" };

function flagFile(icon: string): string {
	const code = icon.toLowerCase();
	return `${FLAG_FILES[code] ?? code}.svg`;
}

/** Phosphor's weights: a name ending in one of these is that weight (`rocket-bold`). */
const PHOSPHOR_WEIGHTS = ["thin", "light", "bold", "fill", "duotone"];

export type IconSetName = "lucide" | "tabler" | "phosphor" | "flags" | "flagsSquare";

export const ICON_SETS: Record<IconSetName, IconSet> = {
	lucide: {
		name: "lucide",
		package: "lucide-static",
		version: "1.96.0",
		path: "icons",
		license: "ISC",
		file: (icon) => `${icon}.svg`,
	},
	tabler: {
		name: "tabler",
		package: "@tabler/icons",
		version: "3.62.0",
		path: "icons",
		license: "MIT",
		// `rocket` is the outline, `rocket-filled` the solid one
		file: (icon) => (icon.endsWith("-filled") ? `filled/${icon.slice(0, -7)}.svg` : `outline/${icon}.svg`),
		names: (files) =>
			files.map((f) => {
				const base = (f.split("/").pop() ?? "").slice(0, -4);
				return f.startsWith("filled/") ? `${base}-filled` : base;
			}),
	},
	phosphor: {
		name: "phosphor",
		package: "@phosphor-icons/core",
		version: "2.1.1",
		path: "assets",
		license: "MIT",
		file: (icon) => {
			const weight = PHOSPHOR_WEIGHTS.find((w) => icon.endsWith(`-${w}`));
			return `${weight ?? "regular"}/${icon}.svg`;
		},
	},
	// Country and region flags by lipis, named by ISO 3166 code (`gb`, `jp`, `gb-sct`, `eu`), in
	// their own colors: 4:3, and square. <Flag> (simba/flag) draws them at their shape and says
	// the country's name.
	flags: {
		name: "flags",
		package: "flag-icons",
		version: "7.10.0",
		path: "flags/4x3",
		license: "MIT",
		colors: true,
		file: flagFile,
	},
	flagsSquare: {
		name: "flags-square",
		package: "flag-icons",
		version: "7.10.0",
		path: "flags/1x1",
		license: "MIT",
		colors: true,
		file: flagFile,
	},
};

/** Where a set's files are on jsDelivr, at the version the names were checked against. */
export function iconSetCdn(set: IconSet): string {
	return `https://cdn.jsdelivr.net/npm/${set.package}@${set.version}/${set.path}`;
}

/**
 * The pack for one set. `baseUrl` is the folder that holds the set's files laid out as in its
 * package (`outline/rocket.svg` for Tabler); the CDN when not given.
 */
export function iconSetPack(set: IconSet, options: { baseUrl?: string; name?: string } = {}): IconPack {
	return urlIconPack({
		name: options.name ?? set.name,
		baseUrl: options.baseUrl ?? iconSetCdn(set),
		file: (icon) => set.file(icon),
		colors: set.colors,
	});
}

/**
 * Registers Lucide, Tabler, Phosphor and the flags. With `baseUrl`, each set is fetched from
 * `<baseUrl>/<set>/` (a server of your own, which can also serve `<set>/index.json` for
 * pickers); without it, from jsDelivr.
 */
export function registerIconSets(options: { baseUrl?: string; sets?: IconSetName[] } = {}): void {
	const base = options.baseUrl?.replace(/\/$/, "");
	for (const key of options.sets ?? (Object.keys(ICON_SETS) as IconSetName[])) {
		const set = ICON_SETS[key];
		registerIconPack(iconSetPack(set, base ? { baseUrl: `${base}/${set.name}` } : {}));
	}
}
