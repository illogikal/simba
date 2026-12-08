/**
 * Checks that `bun run new` still produces a working component: copies the repo (tracked and
 * new files, .gitignore respected) to a temporary folder, adds a component there and runs
 * `bun run check`, `bun run build` and the browser tests of the new component's page (it
 * renders, passes axe in every tab, its presets lay out and color without errors) on the
 * result. Your working tree is never touched.
 *
 *   bun run test:scaffold              adds `checkbox` (@spectrum-css/checkbox)
 *   bun run test:scaffold switch       adds another component
 *
 * Needs the network (it installs the Spectrum package) and Playwright's Chromium for the browser
 * tests (`bunx playwright install chromium`); without Chromium those are skipped with a warning.
 * Runs in CI on every pull request.
 */
import { cpSync, existsSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { chromium } from "playwright";

const root = resolve(import.meta.dir, "..");
const name = process.argv[2] ?? "checkbox";
const copy = mkdtempSync(join(tmpdir(), "scaffold-"));

function run(cmd: string[], cwd = copy) {
	console.log(`\n$ ${cmd.join(" ")}`);
	const result = Bun.spawnSync(cmd, { cwd, stdio: ["inherit", "inherit", "inherit"] });
	if (result.exitCode !== 0) {
		console.error(`\n✗ \`${cmd.join(" ")}\` failed — the scaffolded copy is kept at ${copy}`);
		process.exit(result.exitCode ?? 1);
	}
}

const list = Bun.spawnSync(["git", "ls-files", "--cached", "--others", "--exclude-standard", "-z"], { cwd: root });
const files = list.stdout.toString().split("\0").filter(Boolean);
for (const file of files) {
	try {
		mkdirSync(dirname(join(copy, file)), { recursive: true });
		cpSync(join(root, file), join(copy, file));
	} catch {} // a file deleted but not yet staged
}
console.log(`copied ${files.length} files to ${copy}`);

run(["bun", "install"]);
run(["bun", "run", "new", name]);
run(["bun", "run", "check"]);
run(["bun", "run", "build"]);
const browserTests = existsSync(chromium.executablePath());
if (browserTests)
	run(["bun", "run", "e2e", "--update-snapshots", "-t", `components/${name}|${name} presets|of ${name}`]); // its snapshots are new
else
	console.warn("\n⚠ No Playwright Chromium: skipped the new page's browser tests (`bunx playwright install chromium`)");

rmSync(copy, { recursive: true, force: true });
console.log(
	`\n✓ \`bun run new ${name}\` gives a component that passes \`bun run check\`, builds${browserTests ? " and passes its browser tests" : ""}`,
);
