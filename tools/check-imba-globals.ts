/**
 * Imba treats undeclared identifiers inside classes as `self.<name>`, so a bare `fetch` or
 * `navigator` in a method silently becomes `this.fetch`. This check compiles every .imba
 * file and fails if a well-known global was turned into a property access.
 *
 *   bun run tools/check-imba-globals.ts     (part of `bun run lint`)
 */
import { Glob } from "bun";
import { compile } from "imba/compiler";

const GLOBALS = [
	"window",
	"document",
	"navigator",
	"location",
	"history",
	"localStorage",
	"sessionStorage",
	"fetch",
	"URL",
	"URLSearchParams",
	"setTimeout",
	"clearTimeout",
	"setInterval",
	"clearInterval",
	"requestAnimationFrame",
	"getComputedStyle",
	"matchMedia",
	"EventSource",
	"console",
	"process",
	"Bun",
];
const pattern = new RegExp(`\\b(?:this|self)\\.(${GLOBALS.join("|")})\\b`, "g");

let problems = 0;
for await (const file of new Glob("{packages,apps}/*/src/**/*.imba").scan(".")) {
	const source = await Bun.file(file).text();
	for (const platform of ["node", "browser"]) {
		const result = compile(source, { sourcePath: file, platform }) as { js: string; errors?: any[] };
		if (result.errors?.length) {
			problems++;
			console.error(`${file} (${platform}): compile error — ${result.errors[0].message}`);
			break;
		}
		const found = new Set(result.js.match(pattern) ?? []);
		if (found.size) {
			problems++;
			console.error(`${file} (${platform}): ${[...found].join(", ")} — use globalThis.<name>`);
			break;
		}
	}
}

if (problems) process.exit(1);
console.log("imba globals: ok");
