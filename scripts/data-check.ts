/**
 * `bun run data:check` — says which data packs are due a look.
 *
 * Every pack in `packages/components/src/data` carries a `source` saying where its data came
 * from, when it was last brought in line, and how often that is worth repeating. This walks them
 * and prints the ones that are overdue.
 *
 * It does not go to the network. The point is to be runnable in a hook or on a branch with no
 * connection and still be useful: it answers "has anyone looked at this lately", which is the
 * question that actually goes unanswered. Whether the data is *correct* is the drift test's job
 * (`packages/components/test/data.test.ts`), which is also offline and checks the packs against
 * what the engine's own CLDR tables say.
 *
 * Exits non-zero when something is overdue, so CI can fail on it. `--quiet` prints only the
 * overdue ones.
 */
import { PACKS } from "../packages/components/src/data";
import type { Cadence } from "../packages/components/src/data/pack";

/** How long a pack may go unchecked before this complains. Days. */
const WINDOW: Record<Cadence, number> = {
	never: Number.POSITIVE_INFINITY,
	years: 365,
	months: 31,
	weeks: 7,
};

const DAY = 86_400_000;
const today = new Date();
const quiet = process.argv.includes("--quiet");

type Row = { id: string; age: number; window: number; over: boolean; source: (typeof PACKS)[number]["source"] };

const rows: Row[] = PACKS.map((pack) => {
	const retrieved = new Date(`${pack.source.retrieved}T00:00:00Z`);
	const age = Math.floor((today.getTime() - retrieved.getTime()) / DAY);
	const window = WINDOW[pack.source.cadence];
	return { id: pack.id, age, window, over: age > window, source: pack.source };
});

const overdue = rows.filter((r) => r.over);

if (!quiet) {
	const width = Math.max(...rows.map((r) => r.id.length));
	console.log("\nData packs\n");
	for (const r of rows) {
		const when =
			r.source.cadence === "never"
				? "fixed, nothing to check"
				: `${r.age}d old, ${r.source.cadence === "years" ? "yearly" : r.source.cadence === "months" ? "monthly" : "weekly"}`;
		console.log(`  ${r.over ? "!" : " "} ${r.id.padEnd(width)}  ${when.padEnd(26)}  ${r.source.authority}`);
	}
	console.log("");
}

if (overdue.length === 0) {
	if (!quiet) console.log(`Nothing overdue. ${rows.length} packs.\n`);
	process.exit(0);
}

console.log(`${overdue.length} pack${overdue.length === 1 ? "" : "s"} overdue:\n`);
for (const r of overdue) {
	console.log(`  ${r.id} — last checked ${r.age} days ago, due every ${r.window}`);
	console.log(`    ${r.source.authority}`);
	if (r.source.url) console.log(`    ${r.source.url}`);
	console.log(`    When it is back in line, set retrieved: "${today.toISOString().slice(0, 10)}" in its source.`);
	console.log("");
}
process.exit(1);
