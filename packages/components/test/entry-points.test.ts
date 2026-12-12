import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * The package's public entry points (package.json "exports"). A component added by
 * `bun run new` must be reachable from `simba/<name>` and from `simba/all`, and the shared
 * helpers from `simba` itself. Everything here is imported the way an app would.
 */
const root = join(import.meta.dir, "..");
const exported = JSON.parse(readFileSync(join(root, "package.json"), "utf8")).exports as Record<string, string>;

describe("entry points", () => {
	test("simba exports the store helpers an app needs", async () => {
		const index = (await import("../src/index.imba")) as Record<string, unknown>;
		for (const name of [
			"connectStore",
			"storeActions",
			"storeFactory",
			"storeWarnings",
			"watchStore",
			"unwatchStore",
			"setStrings",
			"strings",
		])
			expect(typeof index[name]).not.toBe("undefined");
	});

	test("simba/all has every component, and matches the per-component entries", async () => {
		const all = (await import("../src/all.imba")) as Record<string, unknown>;
		const ids = readFileSync(join(root, "src/all.imba"), "utf8")
			.split("\n")
			.map((line) => /^export \* from '\.\/components\/([\w-]+)\//.exec(line)?.[1])
			.filter((id): id is string => !!id);
		expect(ids.length).toBeGreaterThan(0);
		for (const id of ids) {
			const one = (await import(`../src/components/${id}/${id}.imba`)) as Record<string, unknown>;
			for (const name of Object.keys(one)) expect(all[name]).toBe(one[name] as never);
		}
		expect(all.theme).toBeDefined();
	});

	test('"exports" points at files that exist', () => {
		for (const [name, path] of Object.entries(exported)) {
			if (path.includes("*")) continue; // the per-component pattern, covered above
			expect({ name, exists: Bun.file(join(root, path)).size > 0 }).toEqual({ name, exists: true });
		}
	});
});
