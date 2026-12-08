/**
 * Spectrum theme of the page, as a mobx-state-tree store: color scheme, scale, text
 * direction and the Express variant. They become classes on <html>
 * (`spectrum spectrum--light spectrum--medium`) that the @spectrum-css/tokens variables
 * hang off, plus the `dir` attribute.
 *
 * - Same conventions as the component stores: camelCase fields, views and actions, and the shared
 *   `set(key, value)` / `update(values)` / `reset()` actions (invalid values are ignored,
 *   `null` restores the default).
 * - The snapshot (color, scale, dir, express) is saved in localStorage on every change.
 * - "system" follows prefers-color-scheme live (`prefersDark` is volatile state).
 * - `apply(root)` writes the classes now and keeps them in sync until its disposer runs.
 */
import { reaction } from "mobx";
import { addDisposer, getSnapshot, type Instance, onSnapshot, type SnapshotIn, types } from "mobx-state-tree";
import { storeActions } from "../lib/store-tag";

export const THEME_OPTIONS = {
	color: [
		{ value: "light", label: "Light" },
		{ value: "dark", label: "Dark" },
		{ value: "system", label: "System" },
	],
	scale: [
		{ value: "medium", label: "Medium" },
		{ value: "large", label: "Large" },
	],
	dir: [
		{ value: "ltr", label: "LTR" },
		{ value: "rtl", label: "RTL" },
	],
} as const;

type Values<T extends readonly { value: string }[]> = T[number]["value"];
export type ColorScheme = Values<typeof THEME_OPTIONS.color>;
export type Scale = Values<typeof THEME_OPTIONS.scale>;
export type Direction = Values<typeof THEME_OPTIONS.dir>;

const values = <T extends readonly { value: string }[]>(options: T) => options.map((o) => o.value) as Values<T>[];

export const STORAGE_KEY = "simba:theme";
const THEME_CLASSES = ["spectrum--light", "spectrum--dark", "spectrum--medium", "spectrum--large", "spectrum--express"];

export const ThemeModel = types
	.model("Theme", {
		color: types.optional(types.enumeration<ColorScheme>("ColorScheme", values(THEME_OPTIONS.color)), "system"),
		scale: types.optional(types.enumeration<Scale>("Scale", values(THEME_OPTIONS.scale)), "medium"),
		dir: types.optional(types.enumeration<Direction>("Direction", values(THEME_OPTIONS.dir)), "ltr"),
		express: types.optional(types.boolean, false),
	})
	.volatile(() => ({
		/** prefers-color-scheme: dark, kept up to date in the browser */
		prefersDark: false,
	}))
	.views((self) => ({
		/** The saved settings (what `set` changes and localStorage holds). */
		get state(): ThemeSnapshot {
			return getSnapshot(self);
		},
		/** "light" or "dark", after resolving "system" */
		get resolvedColor(): "light" | "dark" {
			return self.color === "system" ? (self.prefersDark ? "dark" : "light") : self.color;
		},
	}))
	.views((self) => ({
		get classes(): string[] {
			const classes = ["spectrum", `spectrum--${self.resolvedColor}`, `spectrum--${self.scale}`];
			if (self.express) classes.push("spectrum--express");
			return classes;
		},
	}))
	.views((self) => ({
		/**
		 * Calls `listener` whenever what the page shows changes (including the system
		 * color scheme while on "system"). Returns the unsubscribe function.
		 */
		subscribe(listener: (state: ThemeSnapshot) => void): () => void {
			return reaction(
				() => `${self.classes.join(" ")}|${self.dir}`,
				() => listener(self.state),
			);
		},
	}))
	.actions((self) => ({
		/** set(key, value) · update(values) · reset(): values outside the options are ignored */
		...storeActions(self),
		setPrefersDark(value: boolean) {
			self.prefersDark = value;
		},
		/** Writes the classes and `dir` onto `root` (default <html>) and keeps them in sync. Returns a disposer. */
		apply(root: Element | undefined = globalThis.document?.documentElement): () => void {
			if (!root) return () => {};
			const write = () => {
				root.classList.remove(...THEME_CLASSES);
				root.classList.add(...self.classes);
				root.setAttribute("dir", self.dir);
			};
			write();
			const dispose = reaction(() => `${self.classes.join(" ")}|${self.dir}`, write);
			addDisposer(self, dispose);
			return dispose;
		},
	}))
	.actions((self) => ({
		afterCreate() {
			const media =
				typeof globalThis.matchMedia === "function" ? globalThis.matchMedia("(prefers-color-scheme: dark)") : null;
			if (media) {
				self.setPrefersDark(media.matches);
				const onChange = (event: MediaQueryListEvent) => self.setPrefersDark(event.matches);
				media.addEventListener?.("change", onChange);
				addDisposer(self, () => media.removeEventListener?.("change", onChange));
			}
		},
	}));

export type Theme = Instance<typeof ThemeModel>;
export type ThemeSnapshot = { color: ColorScheme; scale: Scale; dir: Direction; express: boolean };

/** Drops unknown keys and invalid values so a stale or hand-edited snapshot can't break start-up. */
export function sanitizeTheme(raw: unknown): SnapshotIn<typeof ThemeModel> {
	const input = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
	const out: SnapshotIn<typeof ThemeModel> = {};
	if (values(THEME_OPTIONS.color).includes(input.color as ColorScheme)) out.color = input.color as ColorScheme;
	if (values(THEME_OPTIONS.scale).includes(input.scale as Scale)) out.scale = input.scale as Scale;
	if (values(THEME_OPTIONS.dir).includes(input.dir as Direction)) out.dir = input.dir as Direction;
	if (typeof input.express === "boolean") out.express = input.express;
	return out;
}

/** The page's localStorage, or null where reading it throws (sandboxed frames, blocked storage). */
function pageStorage(): Storage | null {
	try {
		return globalThis.localStorage ?? null;
	} catch {
		return null;
	}
}

/**
 * Creates a theme store from `initial` over what localStorage holds, and saves every
 * change back. Pass `storage: null` to keep it in memory (tests, embedded pages).
 */
export function createTheme(
	initial: Partial<ThemeSnapshot> = {},
	storage: Pick<Storage, "getItem" | "setItem"> | null = pageStorage(),
): Theme {
	let saved: unknown = {};
	try {
		saved = JSON.parse(storage?.getItem(STORAGE_KEY) ?? "{}");
	} catch {
		saved = {};
	}
	const theme = ThemeModel.create({ ...sanitizeTheme(saved), ...sanitizeTheme(initial) });
	if (storage) {
		onSnapshot(theme, (snapshot) => {
			try {
				storage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
			} catch {
				// storage can be unavailable (private mode, sandboxed frames); the theme still applies
			}
		});
	}
	return theme;
}

/** The page's theme. */
export const theme = createTheme();

/** Languages written in Chinese, Japanese or Korean script (primary subtags). */
export const CJK_LANGUAGES = ["zh", "ja", "ko"];

/** Whether a language tag ("ja", "zh-Hant", "ko-KR") is written in CJK script. */
export function isCjkLanguage(code: string): boolean {
	return CJK_LANGUAGES.includes(String(code).toLowerCase().split(/[-_]/)[0] ?? "");
}

/**
 * Tells the page which language it is in: sets `lang` on `root` (default <html>, so screen
 * readers pronounce it right) and the `lang-cjk` class that switches Spectrum to its CJK
 * typeface (theme.imba). Call it whenever the app's language changes.
 */
export function applyLanguage(code: string, root: Element | undefined = globalThis.document?.documentElement): void {
	if (!root) return;
	root.setAttribute("lang", code);
	root.classList.toggle("lang-cjk", isCjkLanguage(code));
}
