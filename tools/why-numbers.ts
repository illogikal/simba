/**
 * Measures the numbers on the "Why simba" page (/why), so none of them is quoted from
 * someone else:
 *
 *   bun run why:numbers           prints a table
 *   bun run why:numbers --write   also saves them for the page (apps/docs/src/docs/pages/why.numbers.json)
 *
 * - Setups (tools/why/setup/<framework>): the same app, a button that counts its clicks,
 *   served by Express, in each framework's own recommended way: Imba's own toolchain
 *   (`imba build server.imba`), Vite with the framework's plugin for the others. Each is
 *   installed and built in a temporary folder; we count its files and non-blank lines and
 *   gzip (level 9) the client JS it ships.
 * - Send button (tools/why/send-button.*): the same Spectrum button with pending →
 *   success/error and a timeout, in simba and in React + React Spectrum, bundled by Bun
 *   (minified, production) and gzipped at level 9, JS and CSS.
 * - The docs site: `bun run build`'s app JS and CSS (the code editor loads only on the pages
 *   that use it and is not counted).
 *
 * Needs the network (npm) and Node, which the setups' own tools run on.
 */
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import type { BunPlugin } from "bun";
import { collectedCss, imbaPlugin } from "../packages/components/bun-plugin";

// for the React + React Spectrum send button; the setups pin their own versions
const VERSIONS = {
	react: "19.3.1",
	"react-dom": "19.3.1",
	"@adobe/react-spectrum": "3.47.8",
	"@spectrum-icons/workflow": "4",
};
const FRAMEWORKS = ["imba", "react", "vue", "svelte", "solid"] as const;

const root = resolve(import.meta.dir, "..");
const why = join(import.meta.dir, "why");
const write = process.argv.includes("--write");
const gz = (bytes: Uint8Array) => Bun.gzipSync(bytes as Uint8Array<ArrayBuffer>, { level: 9 }).length;
const countLines = (code: string) => code.split("\n").filter((l) => l.trim()).length;

function filesIn(dir: string): string[] {
	return readdirSync(dir, { recursive: true, encoding: "utf8" })
		.filter((f) => statSync(join(dir, f)).isFile())
		.sort();
}

function run(cmd: string[], cwd: string) {
	const result = Bun.spawnSync(cmd, { cwd, stdout: "pipe", stderr: "pipe" });
	if (result.exitCode !== 0) throw new Error(`${cmd.join(" ")} failed in ${cwd}:\n${result.stderr.toString()}`);
}

// `simba/button` → the workspace package's source, as an installed app would resolve it
const simbaResolver: BunPlugin = {
	name: "simba",
	setup(build) {
		build.onResolve({ filter: /^simba\// }, ({ path }) => {
			const name = path.slice("simba/".length);
			const src = join(root, "packages/components/src");
			return { path: name === "theme" ? join(src, "theme/theme.imba") : join(src, `components/${name}/${name}.imba`) };
		});
	},
};

async function bundle(entry: string, plugins: BunPlugin[] = []) {
	collectedCss.clear();
	const result = await Bun.build({
		entrypoints: [entry],
		target: "browser",
		minify: true,
		conditions: ["production"],
		define: { "process.env.NODE_ENV": '"production"' },
		plugins,
	});
	if (!result.success) throw new AggregateError(result.logs, `couldn't bundle ${entry}`);
	const js = result.outputs.find((o) => o.path.endsWith(".js"))!;
	const css = result.outputs.find((o) => o.path.endsWith(".css"));
	const cssText = (css ? await css.text() : "") + [...collectedCss.values()].join("\n");
	return { js: gz(new Uint8Array(await js.arrayBuffer())), css: cssText ? gz(new TextEncoder().encode(cssText)) : 0 };
}

const tmp = mkdtempSync(join(tmpdir(), "why-numbers-"));
try {
	// setups: install, build with the framework's own tool, measure what the browser gets
	const setups: Record<string, { files: { path: string; code: string }[]; lines: number; js: number }> = {};
	for (const name of FRAMEWORKS) {
		const src = join(why, "setup", name);
		const dir = join(tmp, name);
		cpSync(src, dir, { recursive: true });
		const files = filesIn(src).map((path) => ({ path, code: readFileSync(join(src, path), "utf8") }));
		run(["bun", "install", "--silent"], dir);
		run(name === "imba" ? ["npx", "imba", "build", "server.imba"] : ["npx", "vite", "build"], dir);
		const assets = join(dir, name === "imba" ? "dist/public/assets" : "dist/assets");
		const js = filesIn(assets)
			.filter((f) => f.endsWith(".js"))
			.reduce((sum, f) => sum + gz(new Uint8Array(readFileSync(join(assets, f)))), 0);
		setups[name] = { files, lines: files.reduce((sum, f) => sum + countLines(f.code), 0), js };
	}

	// send button: simba vs. React + React Spectrum, both bundled by Bun
	const rs = join(tmp, "react-spectrum");
	cpSync(join(why, "send-button.react.jsx"), join(rs, "send-button.react.jsx"));
	writeFileSync(join(rs, "package.json"), JSON.stringify({ private: true, type: "module", dependencies: VERSIONS }));
	run(["bun", "install", "--silent"], rs);
	const code = {
		simba: readFileSync(join(why, "send-button.imba"), "utf8"),
		react: readFileSync(join(why, "send-button.react.jsx"), "utf8"),
	};
	const sendButton = {
		simba: {
			...(await bundle(join(why, "send-button.imba"), [simbaResolver, imbaPlugin("browser")])),
			lines: countLines(code.simba),
		},
		reactSpectrum: { ...(await bundle(join(rs, "send-button.react.jsx"))), lines: countLines(code.react) },
	};

	// the docs site as built by `bun run build`
	const docsAssets = join(root, "apps/docs/public/assets");
	let docs: { js: number; css: number } | null = null;
	if (existsSync(join(docsAssets, "manifest.json"))) {
		const manifest = JSON.parse(readFileSync(join(docsAssets, "manifest.json"), "utf8"));
		const file = (url: string) => new Uint8Array(readFileSync(join(docsAssets, url.replace(/^\/assets\//, ""))));
		docs = { js: gz(file(manifest.js)), css: gz(file(manifest.css)) };
	}

	const numbers = {
		measured: new Date().toISOString().slice(0, 10),
		versions: VERSIONS,
		setups,
		sendButton,
		docs,
		code,
	};
	// the page shows the measured files themselves (apps/docs/test/why.test.ts keeps them in sync)
	if (write)
		writeFileSync(join(root, "apps/docs/src/docs/pages/why.numbers.json"), `${JSON.stringify(numbers, null, "\t")}\n`);

	const kb = (n: number) => `${(n / 1000).toFixed(1)} kB`;
	console.log("Counter app with an Express server, each framework's own build (client JS, gzip):");
	for (const [name, s] of Object.entries(setups))
		console.log(`  ${name.padEnd(8)} JS ${kb(s.js).padStart(8)}  ${s.files.length} files  ${s.lines} lines`);
	console.log("Send button with pending → success/error and a timeout (Bun, gzip):");
	for (const [name, s] of Object.entries(sendButton))
		console.log(`  ${name.padEnd(14)} JS ${kb(s.js).padStart(8)}  CSS ${kb(s.css).padStart(8)}  ${s.lines} lines`);
	console.log(
		docs ? `Docs site (gzip): JS ${kb(docs.js)}, CSS ${kb(docs.css)}` : "Docs site: run `bun run build` first",
	);
} finally {
	rmSync(tmp, { recursive: true, force: true });
}
