/**
 * Regenerates the data packs that come from other people's packages.
 *
 * `bun run tools/derive-data.ts` installs nothing and changes nothing on its own: it reads three
 * MIT-licensed packages out of a scratch install and writes our own files from them. The packages
 * are **not** dependencies of this library — deriving at build time keeps the runtime dependency
 * count at zero and keeps the licence story simple, since what ships is our file with the source
 * recorded in it.
 *
 *   npm install --prefix /tmp/derive libphonenumber-js ibantools i18n-postal-address
 *   bun run tools/derive-data.ts
 *
 * Re-run it when `data:check` says one of these packs is due.
 */
const SCRATCH = process.env.DERIVE_FROM ?? "/tmp/derive/node_modules";
const today = new Date().toISOString().slice(0, 10);

async function dialingCodes() {
	const m: any = await import(`${SCRATCH}/libphonenumber-js/index.cjs`);
	const rows = m
		.getCountries()
		.map((c: string) => [c, m.getCountryCallingCode(c)] as const)
		.sort((a: readonly [string, string], b: readonly [string, string]) => a[0].localeCompare(b[0]));
	return `/**
 * International dialing codes, by ISO 3166-1 country.
 *
 * Derived from libphonenumber-js, which is Google's libphonenumber data and the thing that
 * actually knows that +1 is shared by the United States, Canada and nineteen Caribbean countries,
 * and that +7 covers Russia and Kazakhstan. A hand-written list gets those wrong.
 *
 * The country *name* is not stored: it comes from CLDR through \`nameIn\`, so a dialing-code field
 * reads in the page's language like every other pack here.
 *
 * Several codes appear more than once, which is correct and is why the value is the country rather
 * than the code — a picker needs to know which +1 was chosen.
 */
import { type DataSource, type Entry, nameIn, type PackOptions, toOptions } from "./pack";

export const source: DataSource = {
	authority: "libphonenumber (Google), via libphonenumber-js",
	url: "https://github.com/catamphetamine/libphonenumber-js",
	version: "${(await import(`${SCRATCH}/libphonenumber-js/package.json`)).default.version}",
	retrieved: "${today}",
	cadence: "years",
	checkedBy: "manual",
	note: "Derived at build time by tools/derive-data.ts; libphonenumber-js is not a dependency.",
};

/** ISO country code to its calling code, without the plus. */
export const CODES: Readonly<Record<string, string>> = {
${rows.map(([c, d]: readonly [string, string]) => `\t${c}: "${d}",`).join("\n")}
};

export function entries(locale?: string): Entry[] {
	return Object.entries(CODES).map(([country, dial]) => ({
		value: country,
		label: \`\${nameIn("region", country, locale)} (+\${dial})\`,
	}));
}

/** The calling code for a country, with no plus: dialFor("GB") is "44". */
export function dialFor(country: string): string | undefined {
	return CODES[country];
}

export function dialingCodeOptions(o: PackOptions = {}): string {
	return toOptions(entries(o.locale), o);
}
`;
}
async function iban() {
	const ib: any = await import(`${SCRATCH}/ibantools/jsnext/ibantools.js`);
	const specs = ib.countrySpecs;
	const rows = Object.entries(specs)
		.filter(([, v]: [string, any]) => v.chars && v.bban_regexp)
		.sort(([a], [b]) => a.localeCompare(b))
		.map(
			([c, v]: [string, any]) =>
				`\t${c}: { length: ${v.chars}, bban: ${JSON.stringify(v.bban_regexp)}, sepa: ${!!v.SEPA} },`,
		);
	return `/**
 * IBAN: the shape an account number takes in each country, and whether one is valid.
 *
 * Only the per-country *specification* is derived — total length, the pattern the part after the
 * country code must match, and whether the country is in SEPA. The checksum is ours: IBAN uses
 * ISO 7064 mod-97-10, which is a dozen lines and needs no data at all, so there is no reason to
 * carry a dependency for it.
 *
 * What this cannot tell you is whether an account *exists*. That is a paid lookup against SWIFT's
 * directory and belongs behind a provider, not in a component library. Validating the shape
 * offline catches the overwhelming majority of what people actually mistype.
 */
import type { DataSource } from "./pack";

export const source: DataSource = {
	authority: "IBAN Registry (ISO 13616), via ibantools",
	url: "https://www.iso.org/standard/81090.html",
	version: "${(await import(`${SCRATCH}/ibantools/package.json`)).default.version}",
	retrieved: "${today}",
	cadence: "years",
	checkedBy: "manual",
	note: "Specs derived at build time by tools/derive-data.ts; the mod-97 check is implemented here.",
};

export type IbanSpec = { readonly length: number; readonly bban: string; readonly sepa: boolean };

export const SPECS: Readonly<Record<string, IbanSpec>> = {
${rows.join("\n")}
};

/** Upper-cased with spaces removed — the form every check below expects. */
export function normalize(iban: string): string {
	return iban.replace(/[\\s-]/g, "").toUpperCase();
}

/**
 * ISO 7064 mod-97-10. Move the first four characters to the end, turn letters into numbers
 * (A=10 … Z=35), and the whole thing read as one integer must leave remainder 1 when divided by
 * 97. The integer is far too big for a Number, so it is reduced a chunk at a time.
 */
function mod97(input: string): number {
	const rearranged = input.slice(4) + input.slice(0, 4);
	let remainder = 0;
	for (const ch of rearranged) {
		const code = ch.charCodeAt(0);
		const part = code >= 65 && code <= 90 ? String(code - 55) : ch;
		for (const digit of part) remainder = (remainder * 10 + Number(digit)) % 97;
	}
	return remainder;
}

export type IbanProblem = "empty" | "country" | "length" | "shape" | "checksum";

/** What is wrong with it, or null when nothing is. */
export function problemWith(iban: string): IbanProblem | null {
	const value = normalize(iban);
	if (!value) return "empty";
	const spec = SPECS[value.slice(0, 2)];
	if (!spec) return "country";
	if (value.length !== spec.length) return "length";
	if (!new RegExp(spec.bban).test(value.slice(4))) return "shape";
	if (mod97(value) !== 1) return "checksum";
	return null;
}

export const isValid = (iban: string): boolean => problemWith(iban) === null;

/** Grouped in fours, the way an IBAN is printed: GB29 NWBK 6016 1331 9268 19. */
export function format(iban: string): string {
	return (normalize(iban).match(/.{1,4}/g) ?? []).join(" ");
}

/** The country codes an IBAN can start with. */
export const COUNTRIES: readonly string[] = Object.keys(SPECS);
`;
}

async function addressFormats() {
	const f: any = await import(`${SCRATCH}/i18n-postal-address/dist/formats/index.js`);
	// Fields a *form* asks for. The source is built for printing an envelope, so it also carries
	// honorifics, "care of" and a middle name — real parts of a postal address, and noise in a
	// checkout. They are dropped here rather than hidden in the component, so the data says what
	// the form is for.
	const FORM_FIELDS = new Set([
		"givenName",
		"familyName",
		"firstFamilyName",
		"secondFamilyName",
		"companyName",
		"address1",
		"address2",
		"addressNum",
		"city",
		"postalCode",
		"state",
		"region",
		"province",
		"prefecture",
		"republic",
		"do",
		"si",
		"gu",
		"dong",
	]);
	const ADMIN = ["state", "region", "province", "prefecture", "republic", "do"];
	/**
	 * Errors in the upstream data, corrected here with the reason recorded.
	 *
	 * Derived data is not automatically right — it is somebody else's judgement, and auditing the
	 * output is part of deriving it. Reading the fifty-four countries the source says have no
	 * postal code turned up two that plainly do, and both are large: a Chinese or Russian address
	 * form with no postcode field is broken for a very great number of people.
	 *
	 * Each correction names what was wrong. If a future version of the source fixes one, applying
	 * it again is harmless — the row is already what this says it should be.
	 */
	const CORRECTIONS: Record<string, (rows: string[][]) => string[][]> = {
		// China uses six-digit postal codes (邮政编码); the source omits the field entirely.
		// Chinese forms ask for it after the street lines.
		CN: (rows) => [rows[0]!, rows[1]!, ["postalCode"], ...rows.slice(2)],
		// Russia uses six-digit postal codes (почтовый индекс); the source omits them. The index
		// is conventionally written last, after the locality.
		RU: (rows) => [rows[0]!, rows[1]!, rows[2]!, ["postalCode"], ...rows.slice(3)],
	};
	const rows: string[] = [];
	for (const country of Object.keys(f)
		.filter((k) => /^[A-Z]{2}$/.test(k))
		.sort()) {
		const arr: any[] = f[country]?.default?.array ?? [];
		const order = arr
			.map((row: any[]) =>
				row
					.map((cell: any) => (typeof cell === "string" ? cell : cell.attribute))
					.filter((n: string) => FORM_FIELDS.has(n)),
			)
			.filter((row: string[]) => row.length);
		const corrected = CORRECTIONS[country]?.(order as string[][]) ?? order;
		const flat = corrected.flat();
		const admin = ADMIN.find((a) => flat.includes(a)) ?? null;
		rows.push(
			`\t${country}: { order: ${JSON.stringify(corrected)}, postalCode: ${flat.includes("postalCode")}, admin: ${admin ? `"${admin}"` : "null"}, splitFamilyName: ${flat.includes("firstFamilyName")} },`,
		);
	}
	return `/**
 * What an address form looks like in each country.
 *
 * Three facts per country, and each one is a thing forms get wrong:
 *
 * - **\`order\`** — which fields, in which rows. A US form is \`city, state, postalCode\` on one
 *   line; a British one puts the postcode on its own line after the town; a Japanese one starts
 *   with the postal code. Asking in the local order is most of what makes a form feel native.
 * - **\`postalCode\`** — whether the country has one at all. Fifty-four of these do not, and a
 *   required postcode field is the single most common way to make a form impossible to complete
 *   from Ireland, Hong Kong or Panama.
 * - **\`admin\`** — what the country calls its top administrative division: state, region,
 *   province, prefecture, republic. Labelling a Japanese address field "State" is wrong in a way
 *   that is immediately obvious to the person filling it in.
 *
 * Derived from i18n-postal-address (MIT), which is itself built on Google's libaddressinput. The
 * honorifics, middle name and "care of" that the source carries are dropped: they belong on an
 * envelope, not in a checkout.
 *
 * Two countries are corrected on the way through, because derived data is somebody else's
 * judgement and auditing the output is part of deriving it: the source says **China** and
 * **Russia** have no postal code, and both plainly do. See CORRECTIONS in tools/derive-data.ts.
 */
import type { DataSource } from "./pack";

export const source: DataSource = {
	authority: "Google libaddressinput, via i18n-postal-address",
	url: "https://github.com/google/libaddressinput",
	version: "${(await import(`${SCRATCH}/i18n-postal-address/package.json`)).default.version}",
	retrieved: "${today}",
	cadence: "years",
	checkedBy: "manual",
	note: "Derived at build time by tools/derive-data.ts; i18n-postal-address is not a dependency.",
};

/** The name of an administrative division, as that country calls it. */
export type AdminKind = "state" | "region" | "province" | "prefecture" | "republic" | "do";

export type AddressFormat = {
	/** Rows of field names, in the order the country writes them. */
	readonly order: readonly (readonly string[])[];
	readonly postalCode: boolean;
	readonly admin: AdminKind | null;
	/** Spanish-speaking countries take two family names rather than one. */
	readonly splitFamilyName: boolean;
};

export const FORMATS: Readonly<Record<string, AddressFormat>> = {
${rows.join("\n")}
};

/** The United States' layout, used when a country is unknown. */
export const FALLBACK = "US";

export function formatFor(country: string): AddressFormat {
	return FORMATS[country.toUpperCase()] ?? FORMATS[FALLBACK]!;
}

/** Every field the form will ask for in this country, in order, flattened. */
export function fieldsFor(country: string): string[] {
	return formatFor(country).order.flat();
}

export const COUNTRIES: readonly string[] = Object.keys(FORMATS);
`;
}

async function countryContinents() {
	const m: any = await import(`${SCRATCH}/countries-list/mjs/index.js`);
	const rows = Object.entries(m.countries as Record<string, { continent: string }>)
		.sort(([a], [b]) => a.localeCompare(b))
		.map(([code, c]) => `\t${code}: "${c.continent}",`);
	return `/**
 * Which continent each country is on.
 *
 * Derived from countries-list (MIT). \`Intl\` cannot answer this — CLDR knows territory
 * containment but \`supportedValuesOf\` refuses to enumerate regions and \`DisplayNames\` only
 * names them — so the mapping has to come from somewhere, and this is the permissive source.
 *
 * The obvious better source, world-countries, carries UN sub-regions as well (it would have given
 * "Caribbean" for free) and is **ODbL**: share-alike, which can oblige anyone who bundles this
 * library to license their derived database the same way. It is not used for that reason. The
 * named groups that would have come from its sub-regions are written out in country-groups.ts
 * instead, where they are short enough to audit.
 */
import type { DataSource } from "./pack";

export const source: DataSource = {
	authority: "countries-list (MIT)",
	url: "https://github.com/annexare/Countries",
	version: "${(await import(`${SCRATCH}/countries-list/package.json`)).default.version}",
	retrieved: "${today}",
	cadence: "years",
	checkedBy: "manual",
	note: "Derived at build time by tools/derive-data.ts; countries-list is not a dependency.",
};

export type ContinentCode = "AF" | "AN" | "AS" | "EU" | "NA" | "OC" | "SA";

export const CONTINENT_OF: Readonly<Record<string, ContinentCode>> = {
${rows.join("\n")}
} as Readonly<Record<string, ContinentCode>>;

/** The countries on a continent, in code order. */
export function countriesOn(continent: ContinentCode): string[] {
	return Object.keys(CONTINENT_OF).filter((c) => CONTINENT_OF[c] === continent);
}
`;
}

const continentsFile = await countryContinents();
await Bun.write("packages/components/src/data/country-continents.ts", continentsFile);
console.log("wrote country-continents.ts —", (continentsFile.match(/\n\t[A-Z]{2}: /g) ?? []).length, "countries");

const addresses = await addressFormats();
await Bun.write("packages/components/src/data/address-formats.ts", addresses);
console.log("wrote address-formats.ts —", (addresses.match(/\n\t[A-Z]{2}: \{/g) ?? []).length, "countries");

const dialing = await dialingCodes();
await Bun.write("packages/components/src/data/dialing-codes.ts", dialing);
console.log("wrote dialing-codes.ts —", (dialing.match(/\n\t[A-Z]{2}: /g) ?? []).length, "countries");

const ibanFile = await iban();
await Bun.write("packages/components/src/data/iban.ts", ibanFile);
console.log("wrote iban.ts —", (ibanFile.match(/\n\t[A-Z]{2}: \{/g) ?? []).length, "countries");

export {};
