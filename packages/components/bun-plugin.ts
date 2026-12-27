/**
 * Bun plugin that compiles `.imba` files with the Imba compiler. The library ships Imba
 * source, so an app that uses it needs this plugin: `import { imbaPlugin, collectedCss }
 * from 'simba/bun-plugin'`. It is the one Imba plugin for this repo and for the apps built on
 * it (the framework uses it too), so a fix here reaches both.
 *
 * - Runtime (tests, scripts, a server): register it in a preload file (`plugin(imbaPlugin("node"))`).
 * - Bundling (browser): pass it to `Bun.build({ plugins: [imbaPlugin("browser")] })`.
 *
 * Imba-style extensionless imports (`import { x } from './app'`) are rewritten to
 * `./app.imba` (or `./app/index.imba`) when no .ts/.js file with that name exists.
 *
 * Imba emits the CSS of `css` blocks separately from JS. For browser builds it is
 * collected in `collectedCss` so the build script can append it to the stylesheet.
 * CSS imported from Imba (e.g. `import '@spectrum-css/button'`) is bundled
 * by Bun itself into one stylesheet.
 *
 * **A linked library.** An app can take simba straight from a folder on disk
 * (`"simba": "link:../imba-spectrum-next/packages/components"`), which Bun installs as a
 * symlink without installing simba's own dependencies. Imports in simba's files would then
 * look for `mobx-state-tree` and `imba` beside simba rather than in the app, and two copies
 * of either breaks the app: stores from one copy can't sit in a tree of the other, and two
 * Imba runtimes keep two sets of tags. So with `appRoot` set, a package import made from a
 * file outside the app is resolved from the app, and the app's copy is the only one. The
 * compiler is the app's too, for the same reason.
 */

import { existsSync, readFileSync, realpathSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, extname, join, resolve, sep } from "node:path";
import type { BunPlugin } from "bun";

export const collectedCss = new Map<string, string>();

const CODE_EXTENSIONS = [".ts", ".tsx", ".js", ".mjs", ".cjs", ".json"];

/** Returns the specifier to use for a relative import made from `importer`. */
export function resolveImbaSpecifier(specifier: string, importer: string): string {
	if (!specifier.startsWith("./") && !specifier.startsWith("../")) return specifier;
	const base = resolve(dirname(importer), specifier);
	// an existing file (`./theme.css`) is used as is; `./button.preview` is not an extension
	if (extname(specifier) && existsSync(base) && statSync(base).isFile()) return specifier;
	if (CODE_EXTENSIONS.some((ext) => existsSync(base + ext))) return specifier;
	if (existsSync(`${base}.imba`)) return `${specifier}.imba`;
	if (existsSync(join(base, "index.imba"))) return `${specifier}/index.imba`;
	return specifier;
}

const IMPORT_PATTERN = /(\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)(['"])(\.{1,2}\/[^'"]*)\2/g;

function rewriteImports(js: string, importer: string): string {
	return js.replace(IMPORT_PATTERN, (_match, prefix: string, quote: string, specifier: string) => {
		return `${prefix}${quote}${resolveImbaSpecifier(specifier, importer)}${quote}`;
	});
}

/** A package import (`mobx-state-tree`, `@scope/name/sub`), not a path, a URL or a builtin. */
const PACKAGE_IMPORT = /^(?![./]|[a-z]+:)(@[^/]+\/)?[^/]+/;

/** Whether `file` lies inside `dir` (both real paths). */
function inside(file: string, dir: string): boolean {
	return file === dir || file.startsWith(dir.endsWith(sep) ? dir : dir + sep);
}

/** The export a package's `exports` entry names under the conditions given, in their order. */
function pickExport(entry: unknown, conditions: string[]): string | undefined {
	if (typeof entry === "string") return entry;
	if (Array.isArray(entry)) {
		for (const item of entry) {
			const found = pickExport(item, conditions);
			if (found) return found;
		}
		return undefined;
	}
	if (entry && typeof entry === "object") {
		for (const [key, value] of Object.entries(entry)) {
			if (conditions.includes(key)) {
				const found = pickExport(value, conditions);
				if (found) return found;
			}
		}
	}
	return undefined;
}

/**
 * Resolves a package import from `root` for the browser: Bun.resolveSync only knows the
 * runtime's conditions, which would hand a browser build Imba's Node build. Reads the
 * package's `exports` (with `*` patterns) or, without them, its `browser`/`module`/`main`.
 */
export function resolveForBrowser(specifier: string, root: string): string | undefined {
	const match = /^((?:@[^/]+\/)?[^/]+)(\/.*)?$/.exec(specifier);
	if (!match) return undefined;
	const [, name, rest = ""] = match;
	let dir = root;
	let pkgDir: string | undefined;
	for (;;) {
		const candidate = join(dir, "node_modules", name);
		if (existsSync(join(candidate, "package.json"))) {
			pkgDir = candidate;
			break;
		}
		const up = dirname(dir);
		if (up === dir) return undefined;
		dir = up;
	}
	const pkg = JSON.parse(readFileSync(join(pkgDir, "package.json"), "utf8"));
	const subpath = `.${rest}`;
	const conditions = ["browser", "import", "module", "default"];
	let target: string | undefined;
	if (pkg.exports !== undefined) {
		const exports =
			typeof pkg.exports === "string" ||
			Array.isArray(pkg.exports) ||
			!Object.keys(pkg.exports).some((k) => k.startsWith("."))
				? { ".": pkg.exports }
				: pkg.exports;
		if (subpath in exports) target = pickExport(exports[subpath], conditions);
		else {
			for (const [key, value] of Object.entries(exports)) {
				const star = key.indexOf("*");
				if (star < 0) continue;
				const [head, tail] = [key.slice(0, star), key.slice(star + 1)];
				if (subpath.startsWith(head) && subpath.endsWith(tail) && subpath.length >= key.length - 1) {
					const part = subpath.slice(head.length, subpath.length - tail.length);
					target = pickExport(value, conditions)?.replaceAll("*", part);
					break;
				}
			}
		}
	} else if (subpath === ".") {
		target = (typeof pkg.browser === "string" && pkg.browser) || pkg.module || pkg.main || "index.js";
	} else {
		target = subpath;
	}
	if (!target) return undefined;
	const file = resolve(pkgDir, target);
	for (const candidate of [file, ...CODE_EXTENSIONS.map((ext) => file + ext), join(file, "index.js")]) {
		if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
	}
	return undefined;
}

/**
 * The Imba compiler: the app's own when `appRoot` has one, so the code and the runtime it
 * imports come from one version, else the copy beside this file.
 */
function loadCompiler(appRoot?: string): { compile: (source: string, options: object) => any } {
	for (const from of [appRoot, import.meta.dir]) {
		if (!from) continue;
		try {
			return createRequire(join(from, "package.json"))("imba/compiler");
		} catch {}
	}
	throw new Error("simba/bun-plugin: the imba package isn't installed (add it to the app's dependencies)");
}

export interface ImbaPluginOptions {
	/**
	 * The app's folder (where its package.json and node_modules are). Package imports made
	 * from files outside it — a linked library — are resolved from here. Leave it out when the
	 * library is installed normally.
	 */
	appRoot?: string;
}

export function imbaPlugin(platform: "node" | "browser" = "node", options: ImbaPluginOptions = {}): BunPlugin {
	const appRoot = options.appRoot ? realpathSync(options.appRoot) : undefined;
	const { compile } = loadCompiler(appRoot);
	return {
		name: `imba-${platform}`,
		setup(build) {
			if (appRoot) {
				build.onResolve({ filter: PACKAGE_IMPORT }, ({ path, importer }) => {
					if (!importer || !importer.startsWith(sep)) return undefined;
					let real: string;
					try {
						real = realpathSync(importer);
					} catch {
						return undefined;
					}
					// the app's own files, and packages installed in it, resolve as usual
					if (inside(real, appRoot)) return undefined;
					if (platform === "browser") {
						const found = resolveForBrowser(path, appRoot);
						return found ? { path: found } : undefined;
					}
					try {
						return { path: Bun.resolveSync(path, appRoot) };
					} catch {
						return undefined;
					}
				});
			}

			build.onLoad({ filter: /\.imba$/ }, async ({ path }) => {
				const source = await Bun.file(path).text();
				const result: any = compile(source, {
					sourcePath: path,
					platform,
					sourcemap: "inline",
					// browser: CSS goes only to collectedCss (→ app.css), not also into the JS
					...(platform === "browser" ? { styles: "extern" } : {}),
				});

				if (result.errors?.length) {
					const message = result.errors
						.map((e: any) => (typeof e.toSnippet === "function" ? e.toSnippet() : e.message))
						.join("\n\n");
					throw new Error(`Imba compile error in ${path}\n${message}`);
				}

				if (platform === "browser" && result.css) {
					collectedCss.set(path, result.css);
				}

				return { contents: rewriteImports(result.js, path), loader: "js" };
			});
		},
	};
}
