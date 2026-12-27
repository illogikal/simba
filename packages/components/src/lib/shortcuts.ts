/**
 * Keyboard shortcuts, as a toolbar binds them: written as text (`mod+s=Save`), matched against a
 * keydown, and shown and announced the way the platform writes them.
 *
 * `mod` is the platform's command key: ⌘ on a Mac, Ctrl elsewhere. A letter or a digit is
 * matched by the key's place on the keyboard (`KeyS`, `Digit1`) rather than the character it
 * types, because Option on a Mac turns `s` into `ß` and Shift turns `1` into `!`. Any other key
 * is matched by its name, as `KeyboardEvent.key` gives it (`Delete`, `ArrowUp`, `F2`).
 */

export interface KeyCombo {
	/** ⌘ on a Mac, Ctrl elsewhere. */
	mod: boolean;
	ctrl: boolean;
	meta: boolean;
	alt: boolean;
	shift: boolean;
	/** The key itself: a lower-case letter or a digit, or a key name such as `Delete`. */
	key: string;
}

export interface Shortcut {
	combo: KeyCombo;
	/** What the shortcut presses: a control's label or id. */
	action: string;
	/** The combo as it was written, tidied: `mod+shift+z`. */
	text: string;
}

const MODIFIERS: Record<string, keyof Omit<KeyCombo, "key">> = {
	mod: "mod",
	cmd: "meta",
	command: "meta",
	meta: "meta",
	ctrl: "ctrl",
	control: "ctrl",
	alt: "alt",
	option: "alt",
	opt: "alt",
	shift: "shift",
};

/** A combo such as `mod+shift+z`, or null when it names no key or a word it does not know. */
export function parseCombo(text: string): KeyCombo | null {
	const combo: KeyCombo = { mod: false, ctrl: false, meta: false, alt: false, shift: false, key: "" };
	// `+` on its own is a key too (`mod++`): split on the plus signs that join parts
	const parts = text.trim().split(/\+(?!$)/);
	for (const [i, raw] of parts.entries()) {
		const part = raw.trim();
		const modifier = MODIFIERS[part.toLowerCase()];
		if (i < parts.length - 1) {
			if (!modifier) return null;
			combo[modifier] = true;
		} else {
			// `mod+` names no key: its plus is the joining one, left with nothing after it
			if (!part || modifier || (part !== "+" && part.includes("+"))) return null;
			combo.key = part.length === 1 ? part.toLowerCase() : part;
		}
	}
	return combo.key ? combo : null;
}

/**
 * Bindings written one to a line, or separated by commas: `mod+s=Save, mod+shift+z=Redo`.
 * Lines that don't read as a combo and an action are left out.
 */
export function parseShortcuts(text: string): Shortcut[] {
	const out: Shortcut[] = [];
	for (const line of (text ?? "").split(/[\n,]/)) {
		const at = line.indexOf("=");
		if (at <= 0) continue;
		const combo = parseCombo(line.slice(0, at));
		const action = line.slice(at + 1).trim();
		if (!combo || !action) continue;
		out.push({ combo, action, text: line.slice(0, at).trim().toLowerCase() });
	}
	return out;
}

/** Whether this is a Mac (or an iPad with a keyboard), where `mod` is ⌘. */
export function isMacPlatform(): boolean {
	const nav = globalThis.navigator as (Navigator & { userAgentData?: { platform?: string } }) | undefined;
	const platform = nav?.userAgentData?.platform || nav?.platform || "";
	return /mac|iphone|ipad|ipod/i.test(platform);
}

function wants(combo: KeyCombo, mac: boolean) {
	return {
		ctrl: combo.ctrl || (combo.mod && !mac),
		meta: combo.meta || (combo.mod && mac),
		alt: combo.alt,
		shift: combo.shift,
	};
}

/** Whether a keydown is this combo. Every modifier has to match: `mod+s` is not `mod+shift+s`. */
export function matchesCombo(
	combo: KeyCombo,
	event: Pick<KeyboardEvent, "key" | "code" | "ctrlKey" | "metaKey" | "altKey" | "shiftKey">,
	mac: boolean,
): boolean {
	const want = wants(combo, mac);
	if (event.ctrlKey !== want.ctrl || event.metaKey !== want.meta) return false;
	if (event.altKey !== want.alt || event.shiftKey !== want.shift) return false;
	const key = combo.key;
	if (/^[a-z]$/.test(key)) return event.code === `Key${key.toUpperCase()}`;
	if (/^[0-9]$/.test(key)) return event.code === `Digit${key}` || event.code === `Numpad${key}`;
	return (event.key ?? "").toLowerCase() === key.toLowerCase();
}

const KEY_NAMES: Record<string, string> = {
	arrowup: "↑",
	arrowdown: "↓",
	arrowleft: "←",
	arrowright: "→",
	enter: "↵",
	escape: "Esc",
	delete: "Del",
	backspace: "⌫",
	" ": "Space",
	space: "Space",
};

function keyLabel(key: string) {
	return KEY_NAMES[key.toLowerCase()] ?? (key.length === 1 ? key.toUpperCase() : key);
}

/**
 * The combo as a person reads it: `⇧⌘Z` on a Mac (Apple's order, no separators), `Ctrl+Shift+Z`
 * elsewhere.
 */
export function comboLabel(combo: KeyCombo, mac: boolean): string {
	const want = wants(combo, mac);
	const key = keyLabel(combo.key);
	if (mac) return `${want.ctrl ? "⌃" : ""}${want.alt ? "⌥" : ""}${want.shift ? "⇧" : ""}${want.meta ? "⌘" : ""}${key}`;
	return [want.ctrl && "Ctrl", want.meta && "Win", want.alt && "Alt", want.shift && "Shift", key]
		.filter(Boolean)
		.join("+");
}

/**
 * The combo for `aria-keyshortcuts`, which has a vocabulary of its own: modifiers first, by
 * their `KeyboardEvent.key` names (`Control`, `Meta`, `Alt`, `Shift`), then the key.
 */
export function comboAria(combo: KeyCombo, mac: boolean): string {
	const want = wants(combo, mac);
	const key = combo.key === " " ? "Space" : combo.key.length === 1 ? combo.key.toUpperCase() : combo.key;
	return [want.ctrl && "Control", want.meta && "Meta", want.alt && "Alt", want.shift && "Shift", key]
		.filter(Boolean)
		.join("+");
}
