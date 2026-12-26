/**
 * Builds the NANP area-code pack from NANPA's own report.
 *
 *   bun run tools/area-codes.ts                      # fetch the live report
 *   bun run tools/area-codes.ts ~/Downloads/npa.csv  # or build from a file you already have
 *
 * The report is NANPA's "NPA Database" CSV, linked from https://nanpa.com/reports/npa-reports.
 * NANPA moved from nationalnanpa.com to nanpa.com, and the old download address is gone, which is
 * why this script failed before: it was asking the old site for a report the old site no longer has.
 *
 * **It needs real network.** The agent sandbox and the device shell are both behind an egress
 * allowlist that doesn't include nanpa.com, so run it from your own terminal, or CI, or download
 * the CSV by hand and pass its path.
 *
 * The parser is deliberately loose about the file, because it couldn't be checked against a live
 * copy when it was written. It accepts UTF-8 (with or without a byte-order mark), UTF-16 and
 * gzip. It skips any title or date lines above the header. It finds the columns by name, not
 * position: the NPA, the location it serves, and its type and in-service flag when they exist. And
 * it refuses to write fewer than 300 codes, so a report it misreads fails loudly instead of
 * shipping a short list.
 */
const REPORT = "https://reports.nanpa.com/public/npa_report.csv";
const REPORT_PAGE = "https://nanpa.com/reports/npa-reports";
const OUT = "packages/components/src/data/area-codes.ts";

type Row = { npa: string; place: string; kind: string };

function parseCsv(text: string): string[][] {
	const rows: string[][] = [];
	let row: string[] = [];
	let cell = "";
	let quoted = false;
	for (let i = 0; i < text.length; i++) {
		const ch = text[i]!;
		if (quoted) {
			if (ch === '"' && text[i + 1] === '"') {
				cell += '"';
				i++;
			} else if (ch === '"') quoted = false;
			else cell += ch;
		} else if (ch === '"') quoted = true;
		else if (ch === ",") {
			row.push(cell);
			cell = "";
		} else if (ch === "\n") {
			row.push(cell.trim());
			if (row.some(Boolean)) rows.push(row);
			row = [];
			cell = "";
		} else if (ch !== "\r") cell += ch;
	}
	row.push(cell.trim());
	if (row.some(Boolean)) rows.push(row);
	return rows;
}

/** The report's bytes as text, whatever NANPA sent: gzip, UTF-16 either way round, or UTF-8. */
function decode(bytes: Uint8Array<ArrayBuffer>): string {
	if (bytes[0] === 0x1f && bytes[1] === 0x8b) return decode(new Uint8Array(Bun.gunzipSync(bytes)));
	if (bytes[0] === 0xff && bytes[1] === 0xfe) return new TextDecoder("utf-16le").decode(bytes.subarray(2));
	if (bytes[0] === 0xfe && bytes[1] === 0xff) return new TextDecoder("utf-16be").decode(bytes.subarray(2));
	// UTF-16 without a byte-order mark still shows itself: every other byte of ASCII text is 0
	if (bytes.length > 4 && bytes[1] === 0 && bytes[3] === 0) return new TextDecoder("utf-16le").decode(bytes);
	return new TextDecoder("utf-8").decode(bytes).replace(/^\uFEFF/, "");
}

/** A header cell, lower-cased, with underscores and dashes read as spaces: `NPA_ID` → `npa id`. */
const headerWords = (cell: string) => cell.toLowerCase().replace(/[_-]+/g, " ").trim();

/** The first column whose header matches one of the patterns, trying the patterns in order. */
function column(header: string[], ...patterns: RegExp[]): number {
	for (const pattern of patterns) {
		const at = header.findIndex((h) => pattern.test(h));
		if (at >= 0) return at;
	}
	return -1;
}

/** Find the columns by what they are called rather than where they are. */
function readRows(rows: string[][]): Row[] {
	// the header is the first row with an NPA column; anything above it is a title or a date
	const headerAt = rows.slice(0, 10).findIndex((r) => r.some((cell) => /^npa\b|area code/.test(headerWords(cell))));
	const header = (rows[headerAt] ?? []).map(headerWords);
	const npaAt = column(header, /^npa( id| code)?$/, /^npa\b/, /area code/);
	const placeAt = column(header, /^location$/, /area served/, /location|place/, /state|province/);
	const kindAt = column(header, /type of code|^type$/, /^use$/, /type|service/);
	const inServiceAt = column(header, /^in service$/, /^in service (flag|ind)/);
	if (headerAt < 0 || npaAt < 0 || placeAt < 0) {
		throw new Error(
			`Could not find the NPA and location columns. First rows were:\n${rows
				.slice(0, 3)
				.map((r) => `  ${r.join(" | ")}`)
				.join("\n")}\n` +
				"If NANPA have changed the report, update the patterns in readRows rather than guessing at indexes.",
		);
	}
	const out: Row[] = [];
	for (const r of rows.slice(headerAt + 1)) {
		const npa = (r[npaAt] ?? "").trim();
		// a real NPA is three digits, the first 2-9: enough to drop footnotes and blank rows
		if (!/^[2-9]\d{2}$/.test(npa)) continue;
		// the database lists every NPA, assigned or not; keep the ones in service when it says
		if (inServiceAt >= 0 && !/^(y|yes|true|1)$/i.test((r[inServiceAt] ?? "").trim())) continue;
		const place = (r[placeAt] ?? "").trim();
		if (!place) continue;
		out.push({ npa, place, kind: kindAt >= 0 ? (r[kindAt] ?? "").trim() : "" });
	}
	return out;
}

const arg = process.argv[2];
let text: string;
if (arg) {
	text = decode(new Uint8Array(await Bun.file(arg).arrayBuffer()));
	console.log(`read ${arg}`);
} else {
	const res = await fetch(REPORT).catch((error) => {
		throw new Error(
			`Could not reach ${REPORT} (${error}). Download "NPA Database" from ${REPORT_PAGE} and pass its path.`,
		);
	});
	if (!res.ok) {
		throw new Error(`NANPA returned ${res.status}. Download "NPA Database" from ${REPORT_PAGE} and pass its path.`);
	}
	text = decode(new Uint8Array(await res.arrayBuffer()));
	console.log(`fetched ${REPORT}`);
}

const rows = readRows(parseCsv(text));
if (rows.length < 300) {
	throw new Error(`Only ${rows.length} area codes parsed; the NANP has well over 300. Refusing to write a short list.`);
}

// the report lists an NPA once per place it serves; the first row is the one kept
const seen = new Set<string>();
const unique: Row[] = [];
for (const r of rows) {
	if (seen.has(r.npa)) continue;
	seen.add(r.npa);
	unique.push(r);
}
unique.sort((a, b) => a.npa.localeCompare(b.npa));

const today = new Date().toISOString().slice(0, 10);
const body = `/**
 * North American Numbering Plan area codes.
 *
 * The NANP covers the United States, Canada and nineteen other countries and territories that
 * share the +1 calling code, which is why this pack is separate from \`dialing-codes\`: knowing a
 * number starts +1 tells you almost nothing about where it is.
 *
 * Generated by \`bun run tools/area-codes.ts\` from NANPA's published report. Do not edit by hand —
 * re-run the script, which is also what \`data:check\` will tell you to do when this falls due.
 */
import { type DataSource, type Entry, type PackOptions, toOptions } from "./pack";

export const source: DataSource = {
	authority: "North American Numbering Plan Administrator (NANPA)",
	url: "${REPORT_PAGE}",
	version: "",
	retrieved: "${today}",
	cadence: "years",
	checkedBy: "manual",
	note: "Generated by tools/area-codes.ts; area codes split a few times a year with long notice.",
};

export const AREA_CODES: readonly Entry[] = [
${unique.map((r) => `\t{ value: "${r.npa}", label: ${JSON.stringify(`${r.npa} — ${r.place}`)} },`).join("\n")}
];

export function areaCodeOptions(o: PackOptions = {}): string {
	return toOptions(AREA_CODES, { sort: false, ...o });
}
`;

await Bun.write(OUT, body);
console.log(`wrote ${OUT} — ${unique.length} area codes`);
console.log("Now register it in packages/components/src/data/index.ts and add an AreaCodePicker.");

export {};
