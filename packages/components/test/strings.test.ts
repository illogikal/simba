import { afterEach, describe, expect, test } from "bun:test";
import { createCountdownStore } from "../src/components/countdown/countdown.imba";
import { createDialogStore } from "../src/components/dialog/dialog.imba";
import { createDrawerStore } from "../src/components/drawer/drawer.imba";
import { setStrings, strings } from "../src/lib/strings";

const english = { ...strings };
afterEach(() => setStrings(english));

// setStrings changes the words of every store made afterwards. A default written as
// `strings.close` (no `do`) would be read once, when the store's file loads, and ignore it.
describe("setStrings", () => {
	test("stores made afterwards take the new words", () => {
		setStrings({ close: "Schließen", ago: "her" });
		expect(createDialogStore({}).closeLabel).toBe("Schließen");
		expect(createDrawerStore({}).closeLabel).toBe("Schließen");
		expect(createCountdownStore({}).agoWord).toBe("her");
	});

	test("no store default reads a word only once, when its file loads", async () => {
		const files = new Bun.Glob("src/components/*/*.store.imba").scanSync({ cwd: `${import.meta.dir}/..` });
		const once: string[] = [];
		for (const file of files) {
			const source = await Bun.file(`${import.meta.dir}/../${file}`).text();
			for (const line of source.split("\n"))
				if (/types\.\w+\([^)]*,\s*strings\./.test(line)) once.push(`${file}: ${line.trim()}`);
		}
		expect(once).toEqual([]);
	});
});
