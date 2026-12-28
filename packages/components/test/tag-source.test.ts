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

	test("no component draws a mark of its own: every icon comes from Spectrum", () => {
		// Hand-drawn chevrons and crosses were how this library started, and they were wrong:
		// they drift from Spectrum's own geometry, they have to be redrawn at every size, and
		// nobody can swap them. Marks come from the UI icon set (lib/ui-icons.generated.ts),
		// pictures from an icon pack, and illustrations from Adobe's own drawings
		// (illustrations.generated.ts) — all of them data, drawn as `part.d`.
		//
		// What is left is Spectrum's own markup, copied as it is written in Spectrum's docs:
		// shapes a component is built out of rather than icons it shows.
		const shapes: Record<string, string> = {
			"src/components/asset/asset.imba": "Spectrum's file and folder drawings, which are the component",
			"src/components/color-loupe/color-loupe.imba": "the loupe's own outline and its checkerboard",
			"src/components/popover/popover.imba": "the tip, which Spectrum paints with CSS",
			"src/components/slider/slider.imba": "the ramp, which is the track at its widest",
			"src/components/illustrated-message/illustrated-message.imba": "Adobe's drawings, as data",
			"src/components/audio-player/audio-player.imba":
				"the waveform's bars, which are the sound's own loudness, as data",
		};
		const drawn: string[] = [];
		for (const { file, text } of tags) {
			if (shapes[file]) continue;
			for (const [line] of text.matchAll(/^\s*<(path|circle|rect|polyline|polygon|ellipse|line)\b.*$/gm)) {
				if (/\bd=part\.d\b/.test(line)) continue; // a drawing from the icon set
				drawn.push(`${file}: ${line.trim()}`);
			}
		}
		expect(drawn).toEqual([]);
	});
});
