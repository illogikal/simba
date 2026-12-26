/**
 * Builds the docs site into public/assets/. Every file name carries a hash of its content,
 * so browsers can cache them for good and a deploy never serves stale code:
 *
 *   app-<hash>.js, app-<hash>.css   src/main.imba. The CSS holds what Imba files import (each
 *                                   component's @spectrum-css package, the tokens), followed
 *                                   by the components' Imba `css` blocks.
 *   chunks/<name>-<hash>.js          code loaded when it is needed: each guide page, each component page
 *   monaco-<hash>/                   the editor (src/editor/monaco.ts) and its worker, loaded on demand
 *   manifest.json                    the current names; server.ts puts them into the page
 *
 *   bun run build                    production (minified)
 *   bun run tools/build.ts --dev     unminified, inline source maps
 *
 * Monaco takes a few seconds, so in --dev it is only built when missing (or with --monaco).
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { collectedCss, imbaPlugin } from "../../../tools/imba-plugin";
import type { Manifest } from "../server";

const root = resolve(import.meta.dir, "..");
const outdir = resolve(root, "public/assets");
const manifestFile = join(outdir, "manifest.json");

export function readManifest(): Manifest | null {
	try {
		return JSON.parse(readFileSync(manifestFile, "utf8")) as Manifest;
	} catch {
		return null;
	}
}

function writeManifest(change: Partial<Manifest>) {
	const manifest = { js: "", css: "", monaco: "", ...readManifest(), ...change };
	writeFileSync(manifestFile, `${JSON.stringify(manifest, null, "\t")}\n`);
}

const hash = (content: string | Uint8Array) => Bun.hash(content).toString(36).slice(0, 10);

/** Removes the files of earlier builds whose names match `pattern`. */
function removeOld(pattern: RegExp) {
	if (!existsSync(outdir)) return;
	for (const name of readdirSync(outdir))
		if (pattern.test(name)) rmSync(join(outdir, name), { recursive: true, force: true });
}

function report(result: Awaited<ReturnType<typeof Bun.build>>, what: string) {
	if (result.success) return;
	for (const log of result.logs) console.error(log);
	throw new Error(`${what} build failed`);
}

export async function buildApp({ dev = false } = {}) {
	const started = performance.now();
	collectedCss.clear();
	mkdirSync(outdir, { recursive: true });
	removeOld(/^app(-\w+)?\.(js|css|js\.map)$/);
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
		naming: { entry: "app-[hash].[ext]", chunk: "chunks/[name]-[hash].[ext]", asset: "files/[name]-[hash].[ext]" },
		// asset imports (src/assets/lion.png) get a URL relative to the page, not the script,
		// so without this they 404 on any route but "/"
		publicPath: "/assets/",
		define: { "process.env.NODE_ENV": JSON.stringify(dev ? "development" : "production") },
		plugins: [imbaPlugin("browser")],
	});
	report(result, "App");

	// Bun wrote the imported CSS (Spectrum packages, tokens) next to the JS; add Imba's css
	// blocks after it and name the result by its content.
	const js = result.outputs.find((o) => o.kind === "entry-point" && o.path.endsWith(".js"))!.path;
	// With splitting, Bun can write the CSS as more than one file: CSS that only lazily loaded
	// pages import (docs.css, since the guides and the showcase all reach it) lands in a file of
	// its own. The page links one stylesheet, so all of them go into it, the entry's first.
	const cssOutputs = result.outputs
		.filter((o) => o.path.endsWith(".css"))
		.sort((a, b) => Number(b.kind === "entry-point") - Number(a.kind === "entry-point"));
	const bundled = (await Promise.all(cssOutputs.map((o) => Bun.file(o.path).text()))).join("\n");
	for (const o of cssOutputs) rmSync(o.path);
	// Bun compiles files in parallel, so collectedCss fills in no fixed order: sort it, the
	// library before the app, so the output (and its name) only change when the CSS does and
	// the app's own rules come after the components'
	const blocks = [...collectedCss.entries()]
		.sort(([a], [b]) => Number(!a.includes("/packages/")) - Number(!b.includes("/packages/")) || a.localeCompare(b))
		.map(([, block]) => block);
	const css = `${bundled}\n/* Imba component css */\n${blocks.join("\n")}\n`;
	const cssName = `app-${hash(css)}.css`;
	await Bun.write(join(outdir, cssName), css);
	writeManifest({ js: `/assets/${js.slice(outdir.length + 1)}`, css: `/assets/${cssName}` });

	writeFileSync(join(outdir, "build-id"), String(Date.now()));
	console.log(`app built → public/assets (${Math.round(performance.now() - started)} ms)`);
}

export async function buildMonaco({ dev = false } = {}) {
	const started = performance.now();
	const monacoDir = join(outdir, "monaco-build");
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
	// one folder per version: monaco.ts finds its worker next to itself
	const version = hash(readFileSync(join(monacoDir, "monaco.js")));
	removeOld(/^monaco-(?!build$)\w+$/);
	removeOld(/^monaco$/); // the unversioned folder of older builds
	renameSync(monacoDir, join(outdir, `monaco-${version}`));
	writeManifest({ monaco: `/assets/monaco-${version}/` });
	console.log(`monaco built → public/assets/monaco-${version} (${Math.round(performance.now() - started)} ms)`);
}

/** Whether the manifest's Monaco folder exists (dev builds Monaco only when it doesn't). */
export function monacoBuilt(): boolean {
	const dir = readManifest()?.monaco;
	return !!dir && existsSync(join(outdir, dir.replace(/^\/assets\//, ""), "monaco.js"));
}

if (import.meta.main) {
	const dev = process.argv.includes("--dev");
	const monaco = !dev || process.argv.includes("--monaco") || !monacoBuilt();
	await buildApp({ dev });
	if (monaco) await buildMonaco({ dev });
}
