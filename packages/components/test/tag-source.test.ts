import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { Glob } from "bun";

const tags = [...new Glob("src/components/*/*.imba").scanSync({ cwd: `${import.meta.dir}/..` })]
	.filter((file) => !file.endsWith(".styles.imba") && !file.endsWith(".store.imba"))
	.map((file) => ({ file, text: readFileSync(`${import.meta.dir}/../${file}`, "utf8") }));

describe("things Imba will compile but not the way they read", () => {
	test("class flags are written one per line, never chained on one", () => {
		// `.is-selected=selected.is-disabled=disabled` does not set two flags: Imba reads it as
		// `selected.isDisabled = disabled`, which assigns a property to whatever `selected` is
		// and throws on a boolean. It compiles, and the page dies at runtime instead.
		const chained: string[] = [];
		for (const { file, text } of tags) {
			for (const [line] of text.matchAll(/^.*\.is-[\w-]+=\s*[\w.$#]+\.[\w-]*-[\w-]*=.*$/gm)) {
				if (line.trimStart().startsWith("#")) continue;
				chained.push(`${file}: ${line.trim()}`);
			}
		}
		expect(chained).toEqual([]);
	});

	test("no tag declares a prop called `key`, which Imba keeps for itself", () => {
		// `<Tab key='usage'>` never reaches the component: Imba takes a `key` attribute for the
		// render cache that keeps list items in step, so the prop silently stays at its default.
		// A component that wants a key from the page has to call it something else.
		const taken: string[] = [];
		for (const { file, text } of tags) {
			if (/^\s*prop key\b/m.test(text)) taken.push(file);
		}
		expect(taken).toEqual([]);
	});

	test("every tag file that uses a store imports it", () => {
		const missing: string[] = [];
		for (const { file, text } of tags) {
			if (!/\bstore\./.test(text)) continue;
			if (!/import \{[^}]*\w+Store[^}]*\} from/.test(text)) missing.push(file);
		}
		expect(missing).toEqual([]);
	});
});
