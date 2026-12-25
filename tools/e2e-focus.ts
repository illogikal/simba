#!/usr/bin/env bun
/**
 * Runs the end-to-end tests for a few components instead of all of them.
 *
 *   bun run e2e:focus slider swatch        # those two, and whatever uses them
 *   bun run e2e:focus --changed            # whatever git says has changed
 *   bun run e2e:focus swatch --update      # and write their snapshots back
 *   bun run e2e:focus --changed --list     # say what it would run, and stop
 *   bun run e2e:focus --full               # the whole suite, twice: update, then verify
 *
 * The whole suite takes about twenty minutes; a handful of components takes one or two. That
 * is the only reason this exists, so everything here is in service of one question: is the
 * short run telling the truth?
 *
 * Two things make it lie, and both are guarded:
 *
 *   - **A pattern that matches nothing passes.** `bun test -t` prints a green run having
 *     tested nothing at all, which is the worst possible failure for a tool like this. So
 *     every component named here has to be seen running its own snapshot tests, by name,
 *     and the run is failed if one is missing.
 *   - **A filtered `--update-snapshots` truncates bun's snapshot file** to only the tests that
 *     ran: 174 entries become 10. `--update` therefore runs against a copy and puts the new
 *     entries back into the full file itself, rather than letting bun rewrite it. The layout
 *     and colour snapshots are not in that file any more but one file per component in
 *     `e2e/snapshots/` (`e2e/file-snapshot.ts`), which a run rewrites only for what it ran;
 *     their files are copied first all the same, and put back if the run proves nothing.
 *
 * It also refuses to answer when the question is wrong: a change to the tokens, the theme, a
 * file in `lib/` or the docs harness can land anywhere at all, so `--changed` escalates to
 * "run the whole suite" rather than reporting on a few components it happens to know about.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = join(import.meta.dir, "..");
const componentsDir = join(root, "packages/components/src/components");
const snapshotPath = join(root, "e2e/__snapshots__/smoke.test.ts.snap");
/** One file per component and kind: `e2e/snapshots/<kind>/<id>.json`. */
const fileSnapshotDir = join(root, "e2e/snapshots");
const fileSnapshotKinds = ["layout", "colors"];

/** The per-component snapshot files' text, by path; only `ids` when given, else all of them. */
function readFileSnapshots(ids?: string[]): Map<string, string | null> {
	const out = new Map<string, string | null>();
	for (const kind of fileSnapshotKinds) {
		const dir = join(fileSnapshotDir, kind);
		const names = ids
			? ids.map((id) => `${id}.json`)
			: existsSync(dir)
				? readdirSync(dir).filter((file) => file.endsWith(".json"))
				: [];
		for (const file of names) {
			const path = join(dir, file);
			out.set(path, existsSync(path) ? readFileSync(path, "utf8") : null);
		}
	}
	return out;
}

/** Puts per-component snapshot files back as they were read; a file that wasn't there goes. */
function restoreFileSnapshots(saved: Map<string, string | null>): void {
	for (const [path, text] of saved) {
		if (text === null) rmSync(path, { force: true });
		else {
			mkdirSync(join(path, ".."), { recursive: true });
			writeFileSync(path, text);
		}
	}
}

/** What a run did to the per-component snapshot files: changed, new, by their repo path. */
function fileSnapshotChanges(before: Map<string, string | null>): { changed: string[]; added: string[] } {
	const now = readFileSnapshots();
	const short = (path: string) => path.slice(root.length + 1);
	const changed: string[] = [];
	const added: string[] = [];
	for (const [path, text] of now) {
		const was = before.get(path);
		if (was === undefined || was === null) added.push(short(path));
		else if (was !== text) changed.push(short(path));
	}
	return { changed, added };
}

/** Every component in the library, by its folder name, which is also its id in the docs. */
function allComponents(): string[] {
	return [...new Bun.Glob("*/").scanSync({ cwd: componentsDir, onlyFiles: false })]
		.map((entry) => entry.replace(/\/$/, ""))
		.sort();
}

/**
 * Which components each one imports, read from the `../<name>/…` paths in its own files.
 *
 * Both spellings count. `import { Tag } from '../x/x'` brings in behaviour; a bare
 * `import '../x/x.styles'` brings in only a stylesheet, but a stylesheet is just as able to
 * move a component on the page, so a change to x has to retest both.
 */
function importGraph(components: string[]): Map<string, Set<string>> {
	const known = new Set(components);
	const uses = new Map<string, Set<string>>();
	for (const name of components) {
		const found = new Set<string>();
		for (const file of new Bun.Glob("*.imba").scanSync({ cwd: join(componentsDir, name) })) {
			const text = readFileSync(join(componentsDir, name, file), "utf8");
			for (const match of text.matchAll(/(?:from|import) ['"]\.\.\/([a-z0-9-]+)\//g)) {
				const used = match[1] as string;
				if (used !== name && known.has(used)) found.add(used);
			}
		}
		uses.set(name, found);
	}
	return uses;
}

/**
 * The components that would notice a change to these: whatever imports them, whatever imports
 * those, and so on. A swatch reaches the swatch group and the drop zone; most components reach
 * nothing at all, which is why focusing is worth doing.
 */
function withDependants(seeds: string[], uses: Map<string, Set<string>>): string[] {
	const dependants = new Map<string, Set<string>>();
	for (const [name, used] of uses) {
		for (const one of used) {
			if (!dependants.has(one)) dependants.set(one, new Set());
			dependants.get(one)?.add(name);
		}
	}
	const out = new Set(seeds);
	const waiting = [...seeds];
	while (waiting.length) {
		const name = waiting.shift() as string;
		for (const above of dependants.get(name) ?? []) {
			if (!out.has(above)) {
				out.add(above);
				waiting.push(above);
			}
		}
	}
	return [...out].sort();
}

/** What git says has changed, working tree and index alike. */
function changedFiles(): string[] {
	const out = Bun.spawnSync(["git", "status", "--porcelain"], { cwd: root });
	if (out.exitCode !== 0) return [];
	return new TextDecoder()
		.decode(out.stdout)
		.split("\n")
		.map((line) => line.slice(3).trim())
		.filter(Boolean)
		.map((line) => (line.includes(" -> ") ? (line.split(" -> ").pop() as string) : line));
}

/**
 * Paths that no component owns. A change to one of these can show up anywhere, so there is no
 * honest short run to make: the answer is the whole suite.
 */
const sharedPaths = [
	"packages/components/src/lib/",
	"packages/components/src/theme/",
	"apps/docs/src/docs/",
	"apps/docs/src/i18n/",
	"e2e/",
	"tools/",
	"package.json",
	"tsconfig",
	"biome",
];

function componentOf(path: string): string | null {
	const prefixes = ["packages/components/src/components/", "apps/docs/src/components/"];
	for (const prefix of prefixes) {
		if (path.startsWith(prefix)) return path.slice(prefix.length).split("/")[0] ?? null;
	}
	return null;
}

/** How hard to push the machine. Three at a time is what this box survives; CI may take more. */
function concurrencyFrom(args: string[]): string {
	return (args.find((arg) => arg.startsWith("--concurrency="))?.split("=")[1] ?? "3").trim();
}

/** A regular expression that picks out every test belonging to these components. */
function patternFor(names: string[]): string {
	return `(${names.join("|")})`;
}

/**
 * The tests each documented component must be seen to run. These are the generated ones, named
 * from the docs spec, so they exist for every component with a docs page — which makes them the
 * thing to check a filter against.
 */
function expectedTests(name: string): string[] {
	return [`${name} presets match the snapshot`, `${name} presets match the snapshot in light, dark and Express`];
}

type Entry = { key: string; block: string };

/** The snapshot file, split into its entries, with each entry's exact text kept as it was. */
function readSnapshots(text: string): Entry[] {
	const out: Entry[] = [];
	for (const match of text.matchAll(/exports\[`((?:[^`\\]|\\.)*)`\] = `(?:[^`\\]|\\.)*`;\n/g)) {
		out.push({ key: match[1] as string, block: match[0] });
	}
	return out;
}

/**
 * Puts the entries a focused update produced back into the full file. Everything the run did not
 * touch is left exactly as it was, byte for byte; an entry the run no longer produces for a
 * component it covered is dropped, because that preset has gone.
 */
function spliceSnapshots(
	fullText: string,
	focusedText: string,
	names: string[],
): { text: string; added: string[]; dropped: string[] } {
	const full = readSnapshots(fullText);
	const focused = readSnapshots(focusedText);
	const fresh = new Map(focused.map((entry) => [entry.key, entry]));
	const covers = (key: string) => names.some((name) => new RegExp(`\\b${name}\\b`).test(key));
	const dropped: string[] = [];
	let text = fullText;
	const kept = new Set<string>();
	for (const entry of full) {
		const replacement = fresh.get(entry.key);
		if (replacement) {
			text = text.replace(entry.block, replacement.block);
			kept.add(entry.key);
		} else if (covers(entry.key)) {
			text = text.replace(entry.block, "");
			dropped.push(entry.key);
		}
	}
	const added: string[] = [];
	for (const entry of focused) {
		if (kept.has(entry.key)) continue;
		if (full.some((one) => one.key === entry.key)) continue;
		text = `${text.replace(/\n*$/, "")}\n\n${entry.block}`;
		added.push(entry.key);
	}
	return { text, added, dropped };
}

/** Reads the counts out of bun's summary, so a run that died can be told from one that passed. */
function summarise(output: string): { pass: number; fail: number } {
	const pass = Number(/^\s*(\d+) pass/m.exec(output)?.[1] ?? "0");
	const fail = Number(/^\s*(\d+) fail/m.exec(output)?.[1] ?? "0");
	return { pass, fail };
}

/** Runs the suite once, start to finish, streaming it as it goes. */
async function runSuite(args: string[], cwd: string): Promise<{ code: number; output: string }> {
	const proc = Bun.spawn(args, { cwd, stdout: "pipe", stderr: "pipe" });
	let output = "";
	const drain = async (stream: ReadableStream<Uint8Array>) => {
		for await (const chunk of stream) {
			const text = new TextDecoder().decode(chunk);
			output += text;
			process.stdout.write(text);
		}
	};
	await Promise.all([drain(proc.stdout), drain(proc.stderr)]);
	return { code: await proc.exited, output };
}

/**
 * The whole suite, the way a batch ends: write the snapshots, then run again to prove the
 * written ones hold. The copy taken first is the point of doing it here rather than by hand — a
 * run that dies halfway through an update (the kernel killed one for memory this week) leaves
 * the snapshot file holding only what had finished, and without a copy that is unrecoverable.
 */
async function fullRun(concurrency: string): Promise<number> {
	const before = existsSync(snapshotPath) ? readFileSync(snapshotPath, "utf8") : "";
	const was = readSnapshots(before).length;
	const filesBefore = readFileSnapshots();
	const base = ["bun", "test", "e2e", "--timeout", "30000", "--max-concurrency", concurrency];

	console.log(`Updating snapshots across the whole suite (${was} entries to start).\n`);
	const update = await runSuite([...base, "--update-snapshots"], root);
	const after = readFileSync(snapshotPath, "utf8");
	const now = readSnapshots(after).length;
	if (update.code !== 0 || now === 0) {
		if (before) writeFileSync(snapshotPath, before);
		restoreFileSnapshots(filesBefore);
		console.log(`\nThe update run did not finish (${now} entries were written, ${was} restored).`);
		console.log("Nothing has been changed. If the machine ran out of memory, try --concurrency=2.");
		return 1;
	}

	const fresh = new Map(readSnapshots(after).map((entry) => [entry.key, entry.block]));
	const old = new Map(readSnapshots(before).map((entry) => [entry.key, entry.block]));
	const changed = [...fresh.keys()].filter((key) => old.has(key) && old.get(key) !== fresh.get(key));
	const added = [...fresh.keys()].filter((key) => !old.has(key));
	const gone = [...old.keys()].filter((key) => !fresh.has(key));
	console.log(`\nSnapshots: ${was} before, ${now} after.`);
	console.log(
		`  ${[...fresh.keys()].length - changed.length - added.length} identical, ${changed.length} changed, ${added.length} new, ${gone.length} gone`,
	);
	for (const key of [...changed, ...added, ...gone].slice(0, 20)) console.log(`    ${key}`);
	const files = fileSnapshotChanges(filesBefore);
	console.log(
		`  Per-component files: ${filesBefore.size} before, ${files.changed.length} changed, ${files.added.length} new`,
	);
	for (const path of [...files.changed, ...files.added].slice(0, 20)) console.log(`    ${path}`);
	console.log("\nNow running the whole suite again, to prove what was written holds.\n");

	const verify = await runSuite(base, root);
	const counts = summarise(verify.output);
	if (verify.code === 0) console.log(`\nVerified: ${counts.pass} passed, none failed.`);
	else
		console.log(
			`\nThe verify run failed (${counts.fail} of ${counts.pass + counts.fail}). The snapshots written above are still in place.`,
		);
	return verify.code;
}

async function main() {
	const args = process.argv.slice(2);
	const update = args.includes("--update");
	const listOnly = args.includes("--list");
	const noDeps = args.includes("--no-deps");
	const fromGit = args.includes("--changed");
	const concurrency = concurrencyFrom(args);
	const named = args.filter((arg) => !arg.startsWith("--"));

	if (args.includes("--full")) {
		process.exit(await fullRun(concurrencyFrom(args)));
	}

	const components = allComponents();
	const uses = importGraph(components);

	let seeds = named;
	if (fromGit) {
		const changed = changedFiles();
		const shared = changed.filter((path) => sharedPaths.some((prefix) => path.startsWith(prefix)));
		if (shared.length) {
			console.log("Not focusing: these are not owned by any one component, so a change to them can land anywhere.\n");
			for (const path of shared.slice(0, 8)) console.log(`  ${path}`);
			if (shared.length > 8) console.log(`  …and ${shared.length - 8} more`);
			console.log("\nRun the whole suite:  bun run e2e");
			process.exit(2);
		}
		seeds = [...new Set(changed.map(componentOf).filter((one): one is string => !!one && components.includes(one)))];
	}

	if (!seeds.length) {
		console.log("Nothing to focus on. Name some components, or pass --changed.\n");
		console.log("  bun run e2e:focus slider swatch");
		console.log("  bun run e2e:focus --changed");
		process.exit(2);
	}

	const unknown = seeds.filter((name) => !components.includes(name));
	if (unknown.length) {
		console.log(`No such component: ${unknown.join(", ")}`);
		process.exit(2);
	}

	const names = noDeps ? [...seeds].sort() : withDependants(seeds, uses);
	const pulled = names.filter((name) => !seeds.includes(name));
	console.log(`Focusing on ${names.length} component${names.length === 1 ? "" : "s"}: ${names.join(", ")}`);
	if (pulled.length)
		console.log(
			`  (${pulled.join(", ")} came along because ${pulled.length === 1 ? "it uses" : "they use"} one of the others)`,
		);

	// Only components with a docs page have the generated tests, so only those can be checked for.
	const documented = names.filter((name) =>
		existsSync(join(root, "apps/docs/src/components", name, `${name}.docs.ts`)),
	);
	const undocumented = names.filter((name) => !documented.includes(name));
	if (undocumented.length) console.log(`  (no docs page, so nothing generated to check: ${undocumented.join(", ")})`);

	const pattern = patternFor(names);
	if (listOnly) {
		console.log(`\nWould run:  bun test e2e -t "${pattern}"`);
		process.exit(0);
	}

	// A focused update runs against a copy of the snapshot file and the entries are put back
	// afterwards, because bun would otherwise leave the file holding only what ran.
	const before = existsSync(snapshotPath) ? readFileSync(snapshotPath, "utf8") : "";
	if (update && !before) {
		console.log("There is no snapshot file to update yet. Run the whole suite once first.");
		process.exit(2);
	}
	// the per-component files of what this run covers, to put back if it proves nothing
	const filesBefore = readFileSnapshots(documented);

	// bun prints the names of failing tests and no others, so the only way to see what actually
	// ran — which is the whole question here — is to have it write the run out as JUnit and read
	// the names back from that.
	const report = join(tmpdir(), `e2e-focus-${process.pid}.xml`);
	const command = [
		"bun",
		"test",
		"e2e",
		"--timeout",
		"30000",
		"--max-concurrency",
		concurrency,
		"-t",
		pattern,
		"--reporter=junit",
		`--reporter-outfile=${report}`,
	];
	if (update) command.push("--update-snapshots");
	console.log(`\n${command.join(" ")}\n`);

	const proc = Bun.spawn(command, { cwd: root, stdout: "pipe", stderr: "pipe" });
	let output = "";
	const drain = async (stream: ReadableStream<Uint8Array>) => {
		for await (const chunk of stream) {
			const text = new TextDecoder().decode(chunk);
			output += text;
			process.stdout.write(text);
		}
	};
	await Promise.all([drain(proc.stdout), drain(proc.stderr)]);
	const code = await proc.exited;
	void output;

	// Did the filter actually reach what it claimed to? A green run that tested nothing looks
	// exactly like a green run that tested everything, so this is the whole point of the script.
	const ran = new Set<string>();
	if (existsSync(report)) {
		const xml = readFileSync(report, "utf8");
		for (const match of xml.matchAll(/<testcase\b[^>]*\bname="([^"]*)"/g)) {
			ran.add(
				(match[1] as string)
					.replace(/&amp;/g, "&")
					.replace(/&quot;/g, '"')
					.replace(/&lt;/g, "<")
					.replace(/&gt;/g, ">"),
			);
		}
		rmSync(report, { force: true });
	}
	const missing: string[] = [];
	for (const name of documented) {
		for (const wanted of expectedTests(name)) {
			if (![...ran].some((one) => one.includes(wanted))) missing.push(wanted);
		}
	}
	if (!ran.size) missing.push("(the run produced no report at all)");

	if (update) {
		const after = existsSync(snapshotPath) ? readFileSync(snapshotPath, "utf8") : "";
		// If nothing can be read out of what bun just wrote, the file's shape has changed and
		// this script no longer understands it. Splicing then would read as "every entry this
		// run covered is obsolete" and delete them, so the file goes back as it was instead.
		// A file with no entries at all is different: the run reached none of the tests kept
		// there (they are only the Button's now), so there is nothing to splice.
		const reachedNone = !after.includes("exports[");
		if (!reachedNone && readSnapshots(after).length === 0) {
			writeFileSync(snapshotPath, before);
			console.log("\nPut the snapshot file back as it was: nothing could be read out of what the run wrote.");
			console.log("The snapshot format has probably changed — check readSnapshots in tools/e2e-focus.ts.");
			process.exit(1);
		}
		const { text, added, dropped } = reachedNone
			? { text: before, added: [], dropped: [] }
			: spliceSnapshots(before, after, names);
		const merged = readSnapshots(text).length;
		const was = readSnapshots(before).length;
		if (missing.length) {
			writeFileSync(snapshotPath, before);
			restoreFileSnapshots(filesBefore);
			console.log(
				`\nPut the snapshots back as they were (${was} entries, ${filesBefore.size} files): the run did not cover what it should have.`,
			);
		} else {
			writeFileSync(snapshotPath, text);
			console.log(`\nSnapshots: ${was} entries before, ${merged} after.`);
			if (added.length) console.log(`  new: ${added.join(", ")}`);
			if (dropped.length) console.log(`  gone: ${dropped.join(", ")}`);
			const files = fileSnapshotChanges(filesBefore);
			const touched = [...files.changed, ...files.added].filter((path) =>
				documented.some((id) => path.endsWith(`/${id}.json`)),
			);
			console.log(`  Per-component files written: ${touched.length ? touched.join(", ") : "none changed"}`);
		}
	}

	if (missing.length) {
		console.log("\nThese tests never ran, so this run proves nothing about them:\n");
		for (const one of missing.slice(0, 10)) console.log(`  ${one}`);
		console.log("\nThe test names have probably changed. Fix the names this script looks for");
		console.log("(expectedTests, in tools/e2e-focus.ts), or run the whole suite:  bun run e2e");
		process.exit(1);
	}

	if (code === 0) console.log(`\nAll of it passed, for ${names.join(", ")}.`);
	process.exit(code);
}

await main();
