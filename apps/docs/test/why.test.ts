import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import numbers from "../src/docs/pages/why.numbers.json";

// The "Why simba" page quotes why.numbers.json. If the measured files change, the numbers on
// the page are stale: run `bun run why:numbers --write` (needs the network).
const why = join(import.meta.dir, "../../../tools/why");
const lines = (code: string) => code.split("\n").filter((l) => l.trim()).length;

describe("why.numbers.json", () => {
	test("shows the send-button files as they are in tools/why", () => {
		expect(numbers.code.simba).toBe(readFileSync(join(why, "send-button.imba"), "utf8"));
		expect(numbers.code.react).toBe(readFileSync(join(why, "send-button.react.jsx"), "utf8"));
	});

	test("counts their lines the way the page says", () => {
		expect(numbers.sendButton.simba.lines).toBe(lines(numbers.code.simba));
		expect(numbers.sendButton.reactSpectrum.lines).toBe(lines(numbers.code.react));
	});

	test("has a setup for every framework in the comparison table", () => {
		expect(Object.keys(numbers.setups).sort()).toEqual(["imba", "react", "solid", "svelte", "vue"]);
	});

	test("shows every setup file as it is in tools/why/setup", () => {
		for (const [name, setup] of Object.entries(numbers.setups)) {
			const dir = join(why, "setup", name);
			const onDisk = readdirSync(dir, { recursive: true, encoding: "utf8" }).filter((f) =>
				statSync(join(dir, f)).isFile(),
			);
			expect(setup.files.map((f) => f.path).sort()).toEqual(onDisk.sort());
			for (const file of setup.files) expect(file.code).toBe(readFileSync(join(dir, file.path), "utf8"));
			expect(setup.lines).toBe(setup.files.reduce((sum, f) => sum + lines(f.code), 0));
		}
	});
});
