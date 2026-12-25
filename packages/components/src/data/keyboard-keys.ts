/**
 * Keyboard key names — the values a `KeyboardEvent.key` actually holds.
 *
 * For anything that records a shortcut, describes one in help text, or lets someone rebind one.
 * The values here are the real ones, which matters because two of them are easy to get wrong: the
 * space bar's `key` is a single space `" "`, not `"Space"` (that is its `code`), and the modifier
 * keys report `"Control"` and `"Meta"` rather than `"Ctrl"` and `"Cmd"`. The labels say the
 * friendly thing; the values stay exactly what the event will give you, so a comparison written
 * against this pack matches.
 *
 * Printable characters are deliberately absent. A shortcut on a letter reads `event.key === "k"`,
 * and listing twenty-six letters and ten digits would bury the keys that genuinely need naming.
 *
 * This list is a constant: the key names come from the UI Events specification, which adds
 * occasionally and removes never, so a value stored against an older copy stays valid.
 */
import { type DataSource, type Entry, type PackOptions, toOptions } from "./pack";

export const source: DataSource = {
	authority: "UI Events KeyboardEvent key values",
	url: "https://www.w3.org/TR/uievents-key/",
	version: "",
	retrieved: "2026-12-25",
	cadence: "never",
	checkedBy: "fixed",
	note: "Named keys only; printable characters are their own key value.",
};

export const KEYS: readonly Entry[] = [
	{ value: "Alt", label: "Alt", section: "Modifiers" },
	{ value: "AltGraph", label: "AltGraph", section: "Modifiers" },
	{ value: "CapsLock", label: "CapsLock", section: "Modifiers" },
	{ value: "Control", label: "Control", section: "Modifiers" },
	{ value: "Fn", label: "Fn", section: "Modifiers" },
	{ value: "Meta", label: "Meta", section: "Modifiers" },
	{ value: "NumLock", label: "NumLock", section: "Modifiers" },
	{ value: "ScrollLock", label: "ScrollLock", section: "Modifiers" },
	{ value: "Shift", label: "Shift", section: "Modifiers" },
	{ value: "Enter", label: "Enter", section: "Whitespace" },
	{ value: "Tab", label: "Tab", section: "Whitespace" },
	{ value: " ", label: "Space", section: "Whitespace" },
	{ value: "ArrowDown", label: "ArrowDown", section: "Navigation" },
	{ value: "ArrowLeft", label: "ArrowLeft", section: "Navigation" },
	{ value: "ArrowRight", label: "ArrowRight", section: "Navigation" },
	{ value: "ArrowUp", label: "ArrowUp", section: "Navigation" },
	{ value: "End", label: "End", section: "Navigation" },
	{ value: "Home", label: "Home", section: "Navigation" },
	{ value: "PageDown", label: "PageDown", section: "Navigation" },
	{ value: "PageUp", label: "PageUp", section: "Navigation" },
	{ value: "Backspace", label: "Backspace", section: "Editing" },
	{ value: "Clear", label: "Clear", section: "Editing" },
	{ value: "Copy", label: "Copy", section: "Editing" },
	{ value: "Cut", label: "Cut", section: "Editing" },
	{ value: "Delete", label: "Delete", section: "Editing" },
	{ value: "Insert", label: "Insert", section: "Editing" },
	{ value: "Paste", label: "Paste", section: "Editing" },
	{ value: "Redo", label: "Redo", section: "Editing" },
	{ value: "Undo", label: "Undo", section: "Editing" },
	{ value: "Escape", label: "Escape", section: "General" },
	{ value: "Help", label: "Help", section: "General" },
	{ value: "Pause", label: "Pause", section: "General" },
	{ value: "Print", label: "Print", section: "General" },
	{ value: "PrintScreen", label: "PrintScreen", section: "General" },
	{ value: "ContextMenu", label: "ContextMenu", section: "General" },
	{ value: "F1", label: "F1", section: "Function" },
	{ value: "F2", label: "F2", section: "Function" },
	{ value: "F3", label: "F3", section: "Function" },
	{ value: "F4", label: "F4", section: "Function" },
	{ value: "F5", label: "F5", section: "Function" },
	{ value: "F6", label: "F6", section: "Function" },
	{ value: "F7", label: "F7", section: "Function" },
	{ value: "F8", label: "F8", section: "Function" },
	{ value: "F9", label: "F9", section: "Function" },
	{ value: "F10", label: "F10", section: "Function" },
	{ value: "F11", label: "F11", section: "Function" },
	{ value: "F12", label: "F12", section: "Function" },
	{ value: "MediaPlayPause", label: "MediaPlayPause", section: "Media" },
	{ value: "MediaStop", label: "MediaStop", section: "Media" },
	{ value: "MediaTrackNext", label: "MediaTrackNext", section: "Media" },
	{ value: "MediaTrackPrevious", label: "MediaTrackPrevious", section: "Media" },
	{ value: "AudioVolumeDown", label: "AudioVolumeDown", section: "Media" },
	{ value: "AudioVolumeMute", label: "AudioVolumeMute", section: "Media" },
	{ value: "AudioVolumeUp", label: "AudioVolumeUp", section: "Media" },
];

/** How a shortcut reads to a person: ["Control", "k"] becomes "Control + K". */
export function shortcut(keys: readonly string[]): string {
	return keys.map((k) => KEYS.find((e) => e.value === k)?.label ?? (k.length === 1 ? k.toUpperCase() : k)).join(" + ");
}

export function keyOptions(o: PackOptions = {}): string {
	// the order is by what the key is for, not alphabetical: F10 before F2 helps nobody
	return toOptions(KEYS, { sort: false, ...o });
}
