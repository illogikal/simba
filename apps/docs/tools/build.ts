/**
 * Builds the docs site into public/assets/:
 *
 *   app.js + app.css     src/main.imba. app.css holds the CSS imported from Imba files
 *                        (each component's @spectrum-css package, the tokens), followed by
 *                        the CSS of the components' Imba `css` blocks.
 *   monaco/              the editor (src/editor/monaco.ts) and its worker, loaded on demand.
 *
 *   bun run build                    production (minified)
 *   bun run tools/build.ts --dev     unminified, inline source maps
 *
 * Monaco takes a few seconds, so in --dev it is only built when missing (or with --monaco).
 */
import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { collectedCss, imbaPlugin } from "../../../tools/imba-plugin";

const root = resolve(import.meta.dir, "..");
const outdir = resolve(root, "public/assets");
const monacoDir = join(outdir, "monaco");

function report(result: Awaited<ReturnType<typeof Bun.build>>, what: string) {
	if (result.success) return;
	for (const log of result.logs) console.error(log);
	throw new Error(`${what} build failed`);
}

export async function buildApp({ dev = false } = {}) {
	const started = performance.now();
	collectedCss.clear();
	mkdirSync(outdir, { recursive: true });
	for (const file of ["app.js", "app.css", "app.js.map"]) rmSync(join(outdir, file), { force: true });
	rmSync(join(outdir, "chunks"), { recursive: true, force: true });

	const result = await Bun.build({
		entrypoints: [resolve(root, "src/main.imba")],
		outdir,
		target: "browser",
		format: "esm",
		minify: !dev,
		sourcemap: dev ? "inline" : "linked",
		// split so lazily imported code (node-vibrant in the Color studio) loads only when used
		splitting: true,
		naming: { entry: "app.[ext]", chunk: "chunks/[name]-[hash].[ext]", asset: "files/[name]-[hash].[ext]" },
		define: { "process.env.NODE_ENV": JSON.stringify(dev ? "development" : "production") },
		plugins: [imbaPlugin("browser")],
	});
	report(result, "App");

	// Bun wrote the imported CSS (Spectrum packages, tokens) to app.css; add Imba's css blocks after them.
	const appCss = join(outdir, "app.css");
	const bundled = existsSync(appCss) ? await Bun.file(appCss).text() : "";
	await Bun.write(appCss, `${bundled}\n/* Imba component css */\n${[...collectedCss.values()].join("\n")}\n`);

	writeFileSync(join(outdir, "build-id"), String(Date.now()));
	console.log(`app built → public/assets (${Math.round(performance.now() - started)} ms)`);
}

export async function buildMonaco({ dev = false } = {}) {
	const started = performance.now();
	rmSync(monacoDir, { recursive: true, force: true });
	mkdirSync(monacoDir, { recursive: true });

	const result = await Bun.build({
		entrypoints: [
			resolve(root, "src/editor/monaco.ts"),
			resolve(root, "node_modules/monaco-editor/esm/vs/editor/editor.worker.js"),
		],
		outdir: monacoDir,
		target: "browser",
		format: "esm",
		minify: !dev,
		naming: { entry: "[name].[ext]", asset: "files/[name]-[hash].[ext]" },
		loader: { ".ttf": "file" },
		plugins: [imbaPlugin("browser")],
	});
	report(result, "Monaco");
	console.log(`monaco built → public/assets/monaco (${Math.round(performance.now() - started)} ms)`);
}

if (import.meta.main) {
	const dev = process.argv.includes("--dev");
	const monaco = !dev || process.argv.includes("--monaco") || !existsSync(join(monacoDir, "monaco.js"));
	await buildApp({ dev });
	if (monaco) await buildMonaco({ dev });
}
