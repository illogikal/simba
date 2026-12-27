import { describe, expect, test } from "bun:test";
import { comboAria, comboLabel, matchesCombo, parseCombo, parseShortcuts } from "../src/lib/shortcuts";

const key = (
	code: string,
	k: string,
	mods: Partial<Record<"ctrlKey" | "metaKey" | "altKey" | "shiftKey", boolean>> = {},
) => ({
	code,
	key: k,
	ctrlKey: false,
	metaKey: false,
	altKey: false,
	shiftKey: false,
	...mods,
});

describe("shortcuts", () => {
	test("reads bindings one to a line or separated by commas, and skips what it cannot read", () => {
		const list = parseShortcuts("mod+s=Save, mod+shift+z = Redo\nnonsense\nhyper+k=Nope\nmod+=Empty\n=Nothing");
		expect(list.map((s) => [s.text, s.action])).toEqual([
			["mod+s", "Save"],
			["mod+shift+z", "Redo"],
		]);
		expect(parseCombo("mod++")?.key).toBe("+");
		expect(parseCombo("shift")).toBeNull();
	});

	test("mod is ⌘ on a Mac and Ctrl elsewhere, and every modifier has to match", () => {
		const save = parseCombo("mod+s")!;
		expect(matchesCombo(save, key("KeyS", "s", { metaKey: true }), true)).toBe(true);
		expect(matchesCombo(save, key("KeyS", "s", { ctrlKey: true }), true)).toBe(false);
		expect(matchesCombo(save, key("KeyS", "s", { ctrlKey: true }), false)).toBe(true);
		expect(matchesCombo(save, key("KeyS", "S", { ctrlKey: true, shiftKey: true }), false)).toBe(false);
		expect(matchesCombo(save, key("KeyS", "s"), false)).toBe(false);
	});

	test("letters and digits by their place on the keyboard, other keys by name", () => {
		// Option+S types ß on a Mac; it is still S
		expect(matchesCombo(parseCombo("alt+s")!, key("KeyS", "ß", { altKey: true }), true)).toBe(true);
		expect(matchesCombo(parseCombo("shift+1")!, key("Digit1", "!", { shiftKey: true }), false)).toBe(true);
		expect(matchesCombo(parseCombo("Delete")!, key("Delete", "Delete"), false)).toBe(true);
	});

	test("shown the platform's way, and announced in aria-keyshortcuts' words", () => {
		const redo = parseCombo("mod+shift+z")!;
		expect(comboLabel(redo, true)).toBe("⇧⌘Z");
		expect(comboLabel(redo, false)).toBe("Ctrl+Shift+Z");
		expect(comboAria(redo, true)).toBe("Meta+Shift+Z");
		expect(comboAria(redo, false)).toBe("Control+Shift+Z");
	});
});
