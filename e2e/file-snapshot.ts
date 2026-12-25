/**
 * Snapshots kept one file per component, under `e2e/snapshots/<kind>/<id>.json`, in place of
 * bun's single `__snapshots__/smoke.test.ts.snap`.
 *
 * Why: the layout and colour snapshots of every component in one file grew past 12 MB, every
 * re-record rewrote it, and a pull request's diff of it was unreadable. One file per component
 * keeps a change to one component in that component's file, and a filtered run can update
 * only what it ran: bun's own file is rewritten whole, so a filtered `--update-snapshots`
 * prunes every entry it skipped (see `tools/e2e-focus.ts`). Here, files a run doesn't reach
 * are never touched.
 *
 * It behaves as bun's snapshots do:
 *   - a file that is missing is written, and the test passes (a new component's first run);
 *   - with `--update-snapshots` (or `-u`) on the `bun test` command line, a file that differs
 *     is rewritten;
 *   - otherwise a difference fails the test, with the diff and the file's name.
 * `SNAPSHOTS=update` in the environment updates too. With `CI` set, a missing file fails.
 */
import { expect } from "bun:test";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

export const snapshotDir = join(import.meta.dir, "snapshots");

/**
 * Whether this run writes snapshots. Bun keeps its own flags out of the test's `process.argv`,
 * so the run's command line is read from `ps`, which macOS and Linux both have.
 */
const updating = (() => {
	if (process.env.SNAPSHOTS === "update") return true;
	const run = Bun.spawnSync(["ps", "-o", "args=", "-p", String(process.pid)]);
	const args = run.stdout.toString().trim().split(/\s+/);
	return args.includes("--update-snapshots") || args.includes("-u");
})();

/** The file a kind of snapshot of one component is kept in. */
export function snapshotFile(kind: string, id: string): string {
	return join(snapshotDir, kind, `${id}.json`);
}

/**
 * Compares `value` with the snapshot kept for `kind`/`id`, written as indented JSON, so it has
 * to hold only what JSON holds (strings, numbers, booleans, arrays, plain objects).
 */
export function matchFileSnapshot(kind: string, id: string, value: unknown): void {
	const file = snapshotFile(kind, id);
	const text = `${JSON.stringify(value, null, "\t")}\n`;
	const name = `e2e/snapshots/${kind}/${id}.json`;
	if (!existsSync(file)) {
		if (process.env.CI) throw new Error(`${name} is missing, and CI does not write snapshots`);
		mkdirSync(dirname(file), { recursive: true });
		writeFileSync(file, text);
		return;
	}
	const stored = readFileSync(file, "utf8");
	if (stored === text) return;
	if (updating) {
		writeFileSync(file, text);
		return;
	}
	expect(
		JSON.parse(text),
		`${name} no longer matches. If the change is intended: bun run e2e:focus ${id} --update`,
	).toEqual(JSON.parse(stored));
	// equal as values but written differently (key order, spacing): the file is out of date
	throw new Error(`${name} holds the same values written differently; update it: bun run e2e:focus ${id} --update`);
}

/** The components a kind of snapshot is kept for, by the file names in its folder. */
export function snapshotIds(kind: string): string[] {
	const dir = join(snapshotDir, kind);
	if (!existsSync(dir)) return [];
	return readdirSync(dir)
		.filter((file) => file.endsWith(".json"))
		.map((file) => file.slice(0, -".json".length))
		.sort();
}

/**
 * A component's colour rows, grouped by row. Each row ("part: background | border | text |
 * fill") is written once, with the presets and themes it appears in. A part that repeats in a
 * preset (the rows of a menu) carries its count. A row in every preset, alike in each, is
 * written once under "every preset".
 *
 * Kept as lists per preset and theme, the same row was repeated in every one of them: nine
 * tenths of the old file. Grouped, a colour that changes in one preset reads as that row
 * losing the preset and a new row gaining it. The order of parts within a preset is the
 * layout snapshot's business, not this one's.
 */
export function groupColors(
	presets: string[],
	colors: Record<string, Record<string, string[]>>,
): { presets: string[]; rows: Record<string, Record<string, string>> } {
	// row → preset → theme → count, in the order rows are first seen
	const seen = new Map<string, Map<string, Map<string, number>>>();
	for (const preset of presets) {
		for (const [theme, rows] of Object.entries(colors[preset] ?? {})) {
			for (const row of rows) {
				const byPreset = seen.get(row) ?? new Map<string, Map<string, number>>();
				seen.set(row, byPreset);
				const byTheme = byPreset.get(preset) ?? new Map<string, number>();
				byPreset.set(preset, byTheme);
				byTheme.set(theme, (byTheme.get(theme) ?? 0) + 1);
			}
		}
	}
	const where = (byTheme: Map<string, number>) =>
		[...byTheme].map(([theme, count]) => (count === 1 ? theme : `${theme} ×${count}`)).join(", ");
	const rows: Record<string, Record<string, string>> = {};
	for (const [row, byPreset] of seen) {
		const found = presets
			.filter((preset) => byPreset.has(preset))
			.map((preset) => [preset, where(byPreset.get(preset)!)]);
		const first = found[0]?.[1];
		rows[row] =
			found.length === presets.length && presets.length > 1 && found.every(([, at]) => at === first)
				? { "every preset": first as string }
				: Object.fromEntries(found);
	}
	return { presets, rows };
}
