/**
 * Bun plugin that compiles `.imba` files with the Imba compiler. The library ships Imba
 * source, so an app that uses it needs this plugin: `import { imbaPlugin, collectedCss }
 * from 'imba-spectrum-next/bun-plugin'`.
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
 */

import { existsSync, statSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import type { BunPlugin } from "bun";
import { compile } from "imba/compiler";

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

export function imbaPlugin(platform: "node" | "browser" = "node"): BunPlugin {
	return {
		name: `imba-${platform}`,
		setup(build) {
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
