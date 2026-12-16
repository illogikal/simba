import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Every `ariaSomething=` written in a tag is a DOM property, and only some of those property
 * names exist. `ariaReadonly`, `ariaValuetext`, `ariaMultiselectable`, `ariaLabelledby` and
 * `ariaControls` are not among them: setting one does nothing at all, the attribute never
 * reaches the element, and a screen reader is left without it. Nothing fails, nothing warns —
 * the checkbox shipped a `readOnly` that said so to no one until a test went looking for the
 * attribute.
 *
 * The names below are the ones that do reflect, as Chromium has them. Anything else has to be
 * written as a dashed attribute (`aria-controls=`), which always lands.
 */
const REFLECTED = new Set([
	"ariaAtomic",
	"ariaAutoComplete",
	"ariaBusy",
	"ariaChecked",
	"ariaColCount",
	"ariaColIndex",
	"ariaColSpan",
	"ariaCurrent",
	"ariaDescription",
	"ariaDisabled",
	"ariaExpanded",
	"ariaHasPopup",
	"ariaHidden",
	"ariaInvalid",
	"ariaKeyShortcuts",
	"ariaLabel",
	"ariaLevel",
	"ariaLive",
	"ariaModal",
	"ariaMultiLine",
	"ariaMultiSelectable",
	"ariaOrientation",
	"ariaPlaceholder",
	"ariaPosInSet",
	"ariaPressed",
	"ariaReadOnly",
	"ariaRelevant",
	"ariaRequired",
	"ariaRoleDescription",
	"ariaRowCount",
	"ariaRowIndex",
	"ariaRowSpan",
	"ariaSelected",
	"ariaSetSize",
	"ariaSort",
	"ariaValueMax",
	"ariaValueMin",
	"ariaValueNow",
	"ariaValueText",
]);

/** Every .imba file under a directory, deep. */
function imbaFiles(dir: string): string[] {
	const found: string[] = [];
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) found.push(...imbaFiles(path));
		else if (entry.name.endsWith(".imba")) found.push(path);
	}
	return found;
}

describe("aria property names", () => {
	test("every ariaSomething written in a tag is a name the DOM actually has", () => {
		const wrong: string[] = [];
		for (const file of imbaFiles(join(import.meta.dir, "../src"))) {
			const text = readFileSync(file, "utf8");
			for (const match of text.matchAll(/\b(aria[A-Z]\w*)\s*=/g)) {
				const name = match[1] ?? "";
				if (!REFLECTED.has(name)) wrong.push(`${file.split("/src/")[1]}: ${name}`);
			}
		}
		expect(wrong).toEqual([]);
	});
});

describe("aria attribute values", () => {
	test("a dashed aria attribute is never given null", () => {
		// Imba writes a dashed attribute's value out as text, so `null` becomes the word "null"
		// — `aria-readonly="null"`, which axe fails as aria-valid-attr-value and a screen
		// reader cannot read. A boolean attribute takes 'false'; one that should be absent has
		// to be left out of the markup, or set through a property that reflects.
		const wrong: string[] = [];
		for (const file of imbaFiles(join(import.meta.dir, "../src"))) {
			const text = readFileSync(file, "utf8");
			for (const match of text.matchAll(/^.*\baria-[\w-]+=.*$/gm)) {
				const line = match[0];
				if (/\baria-[\w-]+=\([^)]*\bnull\b/.test(line)) wrong.push(`${file.split("/src/")[1]}: ${line.trim()}`);
			}
		}
		expect(wrong).toEqual([]);
	});
});
