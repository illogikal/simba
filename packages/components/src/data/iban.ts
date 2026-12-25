/**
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
	version: "4.5.4",
	retrieved: "2026-12-25",
	cadence: "years",
	checkedBy: "manual",
	note: "Specs derived at build time by tools/derive-data.ts; the mod-97 check is implemented here.",
};

export type IbanSpec = { readonly length: number; readonly bban: string; readonly sepa: boolean };

export const SPECS: Readonly<Record<string, IbanSpec>> = {
	AD: { length: 24, bban: "^[0-9]{8}[A-Z0-9]{12}$", sepa: true },
	AE: { length: 23, bban: "^[0-9]{3}[0-9]{16}$", sepa: false },
	AL: { length: 28, bban: "^[0-9]{8}[A-Z0-9]{16}$", sepa: false },
	AO: { length: 25, bban: "^[0-9]{21}$", sepa: false },
	AT: { length: 20, bban: "^[0-9]{16}$", sepa: true },
	AX: { length: 18, bban: "^[0-9]{14}$", sepa: false },
	AZ: { length: 28, bban: "^[A-Z]{4}[A-Z0-9]{20}$", sepa: false },
	BA: { length: 20, bban: "^[0-9]{16}$", sepa: false },
	BE: { length: 16, bban: "^[0-9]{12}$", sepa: true },
	BF: { length: 28, bban: "^[A-Z0-9]{2}[0-9]{22}$", sepa: false },
	BG: { length: 22, bban: "^[A-Z]{4}[0-9]{6}[A-Z0-9]{8}$", sepa: true },
	BH: { length: 22, bban: "^[A-Z]{4}[A-Z0-9]{14}$", sepa: false },
	BI: { length: 27, bban: "^[0-9]{23}$", sepa: false },
	BJ: { length: 28, bban: "^[A-Z0-9]{2}[0-9]{22}$", sepa: false },
	BL: { length: 27, bban: "^[0-9]{10}[A-Z0-9]{11}[0-9]{2}$", sepa: false },
	BR: { length: 29, bban: "^[0-9]{23}[A-Z]{1}[A-Z0-9]{1}$", sepa: false },
	BY: { length: 28, bban: "^[A-Z]{4}[0-9]{4}[A-Z0-9]{16}$", sepa: false },
	CF: { length: 27, bban: "^[0-9]{23}$", sepa: false },
	CG: { length: 27, bban: "^[0-9]{23}$", sepa: false },
	CH: { length: 21, bban: "^[0-9]{5}[A-Z0-9]{12}$", sepa: true },
	CI: { length: 28, bban: "^[A-Z]{1}[0-9]{23}$", sepa: false },
	CM: { length: 27, bban: "^[0-9]{23}$", sepa: false },
	CR: { length: 22, bban: "^[0-9]{18}$", sepa: false },
	CV: { length: 25, bban: "^[0-9]{21}$", sepa: false },
	CY: { length: 28, bban: "^[0-9]{8}[A-Z0-9]{16}$", sepa: true },
	CZ: { length: 24, bban: "^[0-9]{20}$", sepa: true },
	DE: { length: 22, bban: "^[0-9]{18}$", sepa: true },
	DJ: { length: 27, bban: "^[0-9]{23}$", sepa: false },
	DK: { length: 18, bban: "^[0-9]{14}$", sepa: true },
	DO: { length: 28, bban: "^[A-Z]{4}[0-9]{20}$", sepa: false },
	DZ: { length: 26, bban: "^[0-9]{22}$", sepa: false },
	EE: { length: 20, bban: "^[0-9]{16}$", sepa: true },
	EG: { length: 29, bban: "^[0-9]{25}", sepa: false },
	ES: { length: 24, bban: "^[0-9]{20}$", sepa: true },
	FI: { length: 18, bban: "^[0-9]{14}$", sepa: true },
	FK: { length: 18, bban: "^[A-Z]{2}[0-9]{12}$", sepa: false },
	FO: { length: 18, bban: "^[0-9]{14}$", sepa: false },
	FR: { length: 27, bban: "^[0-9]{10}[A-Z0-9]{11}[0-9]{2}$", sepa: true },
	GA: { length: 27, bban: "^[0-9]{23}$", sepa: false },
	GB: { length: 22, bban: "^[A-Z]{4}[0-9]{14}$", sepa: true },
	GE: { length: 22, bban: "^[A-Z0-9]{2}[0-9]{16}$", sepa: false },
	GF: { length: 27, bban: "^[0-9]{10}[A-Z0-9]{11}[0-9]{2}$", sepa: false },
	GI: { length: 23, bban: "^[A-Z]{4}[A-Z0-9]{15}$", sepa: true },
	GL: { length: 18, bban: "^[0-9]{14}$", sepa: false },
	GP: { length: 27, bban: "^[0-9]{10}[A-Z0-9]{11}[0-9]{2}$", sepa: false },
	GQ: { length: 27, bban: "^[0-9]{23}$", sepa: false },
	GR: { length: 27, bban: "^[0-9]{7}[A-Z0-9]{16}$", sepa: true },
	GT: { length: 28, bban: "^[A-Z0-9]{24}$", sepa: false },
	GW: { length: 25, bban: "^[A-Z]{2}[0-9]{19}$", sepa: false },
	HN: { length: 28, bban: "^[A-Z]{4}[0-9]{20}$", sepa: false },
	HR: { length: 21, bban: "^[0-9]{17}$", sepa: true },
	HU: { length: 28, bban: "^[0-9]{24}$", sepa: true },
	IE: { length: 22, bban: "^[A-Z0-9]{4}[0-9]{14}$", sepa: true },
	IL: { length: 23, bban: "^[0-9]{19}$", sepa: false },
	IQ: { length: 23, bban: "^[A-Z]{4}[0-9]{15}$", sepa: false },
	IR: { length: 26, bban: "^[0-9]{22}$", sepa: false },
	IS: { length: 26, bban: "^[0-9]{22}$", sepa: true },
	IT: { length: 27, bban: "^[A-Z]{1}[0-9]{10}[A-Z0-9]{12}$", sepa: true },
	JO: { length: 30, bban: "^[A-Z]{4}[0-9]{4}[A-Z0-9]{18}$", sepa: false },
	KM: { length: 27, bban: "^[0-9]{23}$", sepa: false },
	KW: { length: 30, bban: "^[A-Z]{4}[A-Z0-9]{22}$", sepa: false },
	KZ: { length: 20, bban: "^[0-9]{3}[A-Z0-9]{13}$", sepa: false },
	LB: { length: 28, bban: "^[0-9]{4}[A-Z0-9]{20}$", sepa: false },
	LC: { length: 32, bban: "^[A-Z]{4}[A-Z0-9]{24}$", sepa: false },
	LI: { length: 21, bban: "^[0-9]{5}[A-Z0-9]{12}$", sepa: true },
	LT: { length: 20, bban: "^[0-9]{16}$", sepa: true },
	LU: { length: 20, bban: "^[0-9]{3}[A-Z0-9]{13}$", sepa: true },
	LV: { length: 21, bban: "^[A-Z]{4}[A-Z0-9]{13}$", sepa: true },
	LY: { length: 25, bban: "^[0-9]{21}$", sepa: false },
	MA: { length: 28, bban: "^[0-9]{24}$", sepa: false },
	MC: { length: 27, bban: "^[0-9]{10}[A-Z0-9]{11}[0-9]{2}$", sepa: true },
	MD: { length: 24, bban: "^[A-Z0-9]{2}[A-Z0-9]{18}$", sepa: false },
	ME: { length: 22, bban: "^[0-9]{18}$", sepa: false },
	MF: { length: 27, bban: "^[0-9]{10}[A-Z0-9]{11}[0-9]{2}$", sepa: false },
	MG: { length: 27, bban: "^[0-9]{23}$", sepa: false },
	MK: { length: 19, bban: "^[0-9]{3}[A-Z0-9]{10}[0-9]{2}$", sepa: false },
	ML: { length: 28, bban: "^[A-Z0-9]{2}[0-9]{22}$", sepa: false },
	MN: { length: 20, bban: "^[0-9]{16}$", sepa: false },
	MQ: { length: 27, bban: "^[0-9]{10}[A-Z0-9]{11}[0-9]{2}$", sepa: false },
	MR: { length: 27, bban: "^[0-9]{23}$", sepa: false },
	MT: { length: 31, bban: "^[A-Z]{4}[0-9]{5}[A-Z0-9]{18}$", sepa: true },
	MU: { length: 30, bban: "^[A-Z]{4}[0-9]{19}[A-Z]{3}$", sepa: false },
	MZ: { length: 25, bban: "^[0-9]{21}$", sepa: false },
	NC: { length: 27, bban: "^[0-9]{10}[A-Z0-9]{11}[0-9]{2}$", sepa: false },
	NE: { length: 28, bban: "^[A-Z]{2}[0-9]{22}$", sepa: false },
	NI: { length: 28, bban: "^[A-Z]{4}[0-9]{20}$", sepa: false },
	NL: { length: 18, bban: "^[A-Z]{4}[0-9]{10}$", sepa: true },
	NO: { length: 15, bban: "^[0-9]{11}$", sepa: true },
	OM: { length: 23, bban: "^[0-9]{3}[A-Z0-9]{16}$", sepa: false },
	PF: { length: 27, bban: "^[0-9]{10}[A-Z0-9]{11}[0-9]{2}$", sepa: false },
	PK: { length: 24, bban: "^[A-Z0-9]{4}[0-9]{16}$", sepa: false },
	PL: { length: 28, bban: "^[0-9]{24}$", sepa: true },
	PM: { length: 27, bban: "^[0-9]{10}[A-Z0-9]{11}[0-9]{2}$", sepa: false },
	PS: { length: 29, bban: "^[A-Z0-9]{4}[0-9]{21}$", sepa: false },
	PT: { length: 25, bban: "^[0-9]{21}$", sepa: true },
	QA: { length: 29, bban: "^[A-Z]{4}[A-Z0-9]{21}$", sepa: false },
	RE: { length: 27, bban: "^[0-9]{10}[A-Z0-9]{11}[0-9]{2}$", sepa: false },
	RO: { length: 24, bban: "^[A-Z]{4}[A-Z0-9]{16}$", sepa: true },
	RS: { length: 22, bban: "^[0-9]{18}$", sepa: false },
	RU: { length: 33, bban: "^[0-9]{14}[A-Z0-9]{15}$", sepa: false },
	SA: { length: 24, bban: "^[0-9]{2}[A-Z0-9]{18}$", sepa: false },
	SC: { length: 31, bban: "^[A-Z]{4}[0-9]{20}[A-Z]{3}$", sepa: false },
	SD: { length: 18, bban: "^[0-9]{14}$", sepa: false },
	SE: { length: 24, bban: "^[0-9]{20}$", sepa: true },
	SI: { length: 19, bban: "^[0-9]{15}$", sepa: true },
	SK: { length: 24, bban: "^[0-9]{20}$", sepa: true },
	SM: { length: 27, bban: "^[A-Z]{1}[0-9]{10}[A-Z0-9]{12}$", sepa: true },
	SN: { length: 28, bban: "^[A-Z]{2}[0-9]{22}$", sepa: false },
	SO: { length: 23, bban: "^[0-9]{19}$", sepa: false },
	ST: { length: 25, bban: "^[0-9]{21}$", sepa: false },
	SV: { length: 28, bban: "^[A-Z]{4}[0-9]{20}$", sepa: false },
	TD: { length: 27, bban: "^[0-9]{23}$", sepa: false },
	TF: { length: 27, bban: "^[0-9]{10}[A-Z0-9]{11}[0-9]{2}$", sepa: false },
	TG: { length: 28, bban: "^[A-Z]{2}[0-9]{22}$", sepa: false },
	TL: { length: 23, bban: "^[0-9]{19}$", sepa: false },
	TN: { length: 24, bban: "^[0-9]{20}$", sepa: false },
	TR: { length: 26, bban: "^[0-9]{5}[A-Z0-9]{17}$", sepa: false },
	UA: { length: 29, bban: "^[0-9]{6}[A-Z0-9]{19}$", sepa: false },
	VA: { length: 22, bban: "^[0-9]{18}", sepa: true },
	VG: { length: 24, bban: "^[A-Z0-9]{4}[0-9]{16}$", sepa: false },
	WF: { length: 27, bban: "^[0-9]{10}[A-Z0-9]{11}[0-9]{2}$", sepa: false },
	XK: { length: 20, bban: "^[0-9]{16}$", sepa: false },
	YE: { length: 30, bban: "[A-Z]{4}[0-9]{4}[0-9A-Z]{18}", sepa: false },
	YT: { length: 27, bban: "^[0-9]{10}[A-Z0-9]{11}[0-9]{2}$", sepa: false },
};

/** Upper-cased with spaces removed — the form every check below expects. */
export function normalize(iban: string): string {
	return iban.replace(/[\s-]/g, "").toUpperCase();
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
