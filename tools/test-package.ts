/**
 * Checks the published package works in an app outside this repo: packs it (tools/package.ts),
 * installs the tarball into a fresh temporary app under its plain name (as the Get started
 * page says), builds the app with the plugin the package ships, and renders it in Chromium.
 *
 *   bun run test:package
 *
 * Needs the network (the app installs mobx, imba …) and Playwright's Chromium.
 */
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright";
import { pack } from "./package";

const app = mkdtempSync(join(tmpdir(), "isn-app-"));

function run(cmd: string[]) {
	console.log(`$ ${cmd.join(" ")}`);
	const result = Bun.spawnSync(cmd, { cwd: app, stdio: ["inherit", "inherit", "inherit"] });
	if (result.exitCode !== 0) {
		console.error(`✗ \`${cmd.join(" ")}\` failed — the app is kept at ${app}`);
		process.exit(1);
	}
}

const tarball = pack();
writeFileSync(
	join(app, "package.json"),
	JSON.stringify({
		name: "isn-test-app",
		private: true,
		type: "module",
		dependencies: { "imba-spectrum-next": `file:${tarball}` },
	}),
);
writeFileSync(
	join(app, "main.imba"),
	`import { theme } from 'imba-spectrum-next/theme'
import { Button, createButtonStore } from 'imba-spectrum-next/button'

theme.apply!
const save = createButtonStore({ variant: 'negative', label: 'Delete' })
imba.mount <Button store=save>
`,
);
writeFileSync(
	join(app, "build.ts"),
	`import { collectedCss, imbaPlugin } from "imba-spectrum-next/bun-plugin";
const result = await Bun.build({ entrypoints: ["main.imba"], outdir: "out", target: "browser", plugins: [imbaPlugin("browser")] });
if (!result.success) { for (const log of result.logs) console.error(log); process.exit(1); }
await Bun.write("out/imba.css", [...collectedCss.values()].join("\\n"));
`,
);
writeFileSync(
	join(app, "index.html"),
	`<!doctype html><html><head><link rel="stylesheet" href="out/imba.css"></head><body><script type="module" src="out/main.js"></script></body></html>`,
);

run(["bun", "install"]);
run(["bun", "run", "build.ts"]);

// browsers don't run module scripts from file://, so serve the app
const server = Bun.serve({
	port: 0,
	fetch: async (req) => {
		const file = Bun.file(join(app, new URL(req.url).pathname.slice(1) || "index.html"));
		return (await file.exists()) ? new Response(file) : new Response("Not found", { status: 404 });
	},
});
const browser = await chromium.launch();
try {
	const page = await browser.newPage();
	const errors: string[] = [];
	page.on("pageerror", (e) => errors.push(e.message));
	await page.goto(`http://localhost:${server.port}/`);
	const button = page.locator("button.spectrum-Button");
	await button.waitFor({ timeout: 5000 });
	const state = await button.evaluate((b) => ({
		classes: b.className,
		text: b.textContent?.trim(),
		background: getComputedStyle(b).backgroundColor,
		themed: document.documentElement.classList.contains("spectrum"),
	}));
	const ok =
		state.classes.includes("spectrum-Button--negative") &&
		state.text === "Delete" &&
		state.themed &&
		state.background !== "rgba(0, 0, 0, 0)" &&
		errors.length === 0;
	if (!ok) {
		console.error("✗ the app didn't render as expected:", { ...state, errors, app });
		process.exit(1);
	}
	console.log(
		`✓ an app outside the repo installs the packed library, builds it with its plugin and renders a styled Button (${state.background})`,
	);
} finally {
	await browser.close();
	server.stop(true);
}
rmSync(app, { recursive: true, force: true });
