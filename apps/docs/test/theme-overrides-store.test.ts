import { describe, expect, test } from "bun:test";
import { exportImba } from "../src/docs/theme-overrides";
// @ts-expect-error Imba module
import { createThemeOverrides, OVERRIDES_STORAGE_KEY } from "../src/docs/theme-overrides.store.imba";

/** A storage that keeps what it is given, so saving and reloading can be tested. */
function memoryStorage(seed: Record<string, string> = {}) {
	const items = { ...seed };
	return {
		items,
		getItem: (key: string) => items[key] ?? null,
		setItem: (key: string, value: string) => {
			items[key] = value;
		},
	};
}

describe("the theme store", () => {
	test("setting, replacing, scoping and clearing a variable", () => {
		const store = createThemeOverrides(null);
		store.set("--spectrum-gray-50", "#fff", "light");
		store.set("--spectrum-gray-50", "#111", "dark");
		store.set("--spectrum-gray-50", "#eee", "light"); // replaces, not a second entry
		expect(store.count).toBe(2);
		expect(store.lookup("--spectrum-gray-50", "light")).toBe("#eee");
		expect(store.lookup("--spectrum-gray-50", "all")).toBeNull();

		store.set("--spectrum-gray-50", "  ", "light"); // an empty value removes it
		expect(store.count).toBe(1);
		store.clear();
		expect(store.count).toBe(0);
	});

	test("a value that could escape its declaration is not stored", () => {
		const store = createThemeOverrides(null);
		store.set("--spectrum-gray-50", "red; } body { display: none", "all");
		store.set("not-a-variable", "red", "all");
		expect(store.count).toBe(0);
	});

	test("a theme survives a reload, and junk in storage is dropped", () => {
		const storage = memoryStorage();
		const store = createThemeOverrides(storage);
		store.rename("Ocean");
		store.set("--spectrum-accent-color-900", "#3b63fb");
		expect(storage.items[OVERRIDES_STORAGE_KEY]).toContain("#3b63fb");

		const saved = JSON.parse(storage.items[OVERRIDES_STORAGE_KEY]!);
		saved.themes[0].items.push(
			{ name: "oops", value: "red", scope: "all" },
			{ name: "--x", value: "red", scope: "sideways" },
		);
		const reloaded = createThemeOverrides(memoryStorage({ [OVERRIDES_STORAGE_KEY]: JSON.stringify(saved) }));
		expect(reloaded.name).toBe("Ocean");
		expect(reloaded.count).toBe(1);
		expect(reloaded.lookup("--spectrum-accent-color-900", "all")).toBe("#3b63fb");
	});

	test("switching the theme off shows simba's own look, keeps the theme, and survives a reload", () => {
		const storage = memoryStorage();
		const store = createThemeOverrides(storage);
		store.set("--spectrum-accent-color-900", "#3b63fb");
		expect(store.applied).toBe(true);
		expect(store.shown).toHaveLength(1);
		const steps = store.history.history.length;

		store.setApplied(false);
		expect(store.shown).toHaveLength(0); // the page shows nothing of it
		expect(store.list).toHaveLength(1); // the theme is still there, and still exports
		expect(store.history.history.length).toBe(steps); // and it is not an edit to undo

		const reloaded = createThemeOverrides(
			memoryStorage({ [OVERRIDES_STORAGE_KEY]: storage.items[OVERRIDES_STORAGE_KEY]! }),
		);
		expect(reloaded.applied).toBe(false);

		// an edit to a theme the page isn't showing switches it back on, so the edit can be seen
		store.set("--spectrum-accent-color-1000", "#2a4ed6");
		expect(store.applied).toBe(true);
	});

	test("the single theme the first version saved is read as the first of many", () => {
		const old = { name: "Ocean", items: [{ name: "--spectrum-gray-50", value: "#111", scope: "dark" }] };
		const store = createThemeOverrides(memoryStorage({ [OVERRIDES_STORAGE_KEY]: JSON.stringify(old) }));
		expect(store.themes.length).toBe(1);
		expect(store.name).toBe("Ocean");
		expect(store.lookup("--spectrum-gray-50", "dark")).toBe("#111");
	});

	test("multiple themes: adding, switching, and never ending up with none", () => {
		const store = createThemeOverrides(null);
		store.rename("First");
		store.set("--spectrum-gray-50", "#111", "dark");
		const second = store.add("Second");
		expect(store.name).toBe("Second");
		expect(store.count).toBe(0); // a new theme starts empty
		expect(store.themes.length).toBe(2);

		store.select(store.themes[0]!.id);
		expect(store.name).toBe("First");
		expect(store.count).toBe(1);
		expect(store.scopesFor("--spectrum-gray-50")).toEqual(["dark"]);

		store.removeTheme(second);
		expect(store.themes.length).toBe(1);
		store.removeTheme(store.themes[0]!.id);
		expect(store.themes.length).toBe(1); // the last one removed leaves a fresh empty theme
		expect(store.count).toBe(0);
	});

	test("importing a file makes a new theme and leaves the old one alone", () => {
		const store = createThemeOverrides(null);
		store.rename("First");
		store.set("--spectrum-gray-50", "#999");

		const file = exportImba([{ name: "--spectrum-accent-color-900", value: "#3b63fb", scope: "all" }]);
		expect(store.import(file, "From a file")).toBe(1);
		expect(store.name).toBe("From a file");
		expect(store.count).toBe(1);
		expect(store.import("nothing to see here")).toBe(0); // no overrides: no new theme
		expect(store.themes.length).toBe(2);

		store.select(store.themes[0]!.id);
		expect(store.lookup("--spectrum-gray-50", "all")).toBe("#999");
	});

	test("a theme file can replace the active theme's overrides", () => {
		const store = createThemeOverrides(null);
		store.set("--spectrum-gray-50", "#111", "dark");
		store.set("--spectrum-accent-color-900", "#3b63fb");
		const file = exportImba(store.list);

		const other = createThemeOverrides(null);
		other.set("--spectrum-gray-50", "#999"); // replaced wholesale by the file
		expect(other.load(file)).toBe(2);
		expect(other.count).toBe(2);
		expect(other.lookup("--spectrum-gray-50", "dark")).toBe("#111");
		expect(other.lookup("--spectrum-gray-50", "all")).toBeNull();
	});
});

describe("the theme's clock", () => {
	test("a new theme is stamped, and editing moves updatedAt forward", async () => {
		const store = createThemeOverrides(null);
		expect(store.active.createdAt).toBeGreaterThan(0);
		const made = store.active.createdAt;
		const first = store.active.updatedAt;
		await Bun.sleep(2);
		store.set("--spectrum-accent-color-900", "#111111");
		expect(store.active.updatedAt).toBeGreaterThan(first);
		// made once, not re-made on every edit
		expect(store.active.createdAt).toBe(made);
	});

	test("undo puts the variables back without rewinding the clock", async () => {
		const store = createThemeOverrides(null);
		store.set("--spectrum-accent-color-900", "#111111");
		const afterSet = store.active.updatedAt;
		await Bun.sleep(2);
		store.undo();
		// the override is gone again...
		expect(store.lookup("--spectrum-accent-color-900", "all")).toBeNull();
		// ...but the file we would write now was written now
		expect(store.active.updatedAt).toBeGreaterThanOrEqual(afterSet);
	});
});

describe("undo and redo", () => {
	test("one action is one step, however many variables it touched", () => {
		const store = createThemeOverrides(null);
		store.load("global css .spectrum\n\t--spectrum-gray-50: #111111\n\t--spectrum-gray-75: #222222");
		expect(store.count).toBe(2);
		expect(store.entries).toHaveLength(1);
		store.undo();
		expect(store.count).toBe(0);
	});

	test("it walks back and forward through values", () => {
		const store = createThemeOverrides(null);
		store.set("--spectrum-accent-color-900", "#111111");
		store.set("--spectrum-accent-color-900", "#222222");
		store.undo();
		expect(store.lookup("--spectrum-accent-color-900", "all")).toBe("#111111");
		store.redo();
		expect(store.lookup("--spectrum-accent-color-900", "all")).toBe("#222222");
	});

	test("the stack stops at twenty-five, dropping the oldest", () => {
		const store = createThemeOverrides(null);
		for (let i = 0; i < 40; i++) store.set("--spectrum-accent-color-900", `#${String(i).padStart(6, "0")}`);
		expect(store.history.history).toHaveLength(25);
		// the labelled entries are the same length, or the History tab would describe the wrong step
		expect(store.entries).toHaveLength(25);
	});

	test("renaming a theme is not an undo step", () => {
		const store = createThemeOverrides(null);
		store.set("--spectrum-accent-color-900", "#111111");
		const steps = store.entries.length;
		store.rename("Midnight");
		expect(store.entries).toHaveLength(steps);
		expect(store.name).toBe("Midnight");
	});

	test("a new theme, or switching, throws the stack away whole", () => {
		const store = createThemeOverrides(null);
		store.set("--spectrum-accent-color-900", "#111111");
		expect(store.entries).toHaveLength(1);
		store.add("Second");
		// both halves, or clearing would itself have been a step that put the history back
		expect(store.entries).toHaveLength(0);
		expect(store.history.history).toHaveLength(0);
		expect(store.history.canUndo).toBe(false);

		store.set("--spectrum-gray-50", "#222222");
		const first = store.themes[0].id;
		store.select(first);
		expect(store.entries).toHaveLength(0);
		expect(store.activeId).toBe(first);
	});

	test("each step says what it was, in data rather than words", () => {
		const store = createThemeOverrides(null);
		store.set("--spectrum-accent-color-900", "#111111");
		expect(store.entries[0].kind).toBe("set");
		expect(store.entries[0].name).toBe("--spectrum-accent-color-900");
		expect(store.entries[0].value).toBe("#111111");
		expect(store.entries[0].at).toBeGreaterThan(0);
		store.remove("--spectrum-accent-color-900");
		expect(store.entries[1].kind).toBe("remove");
	});
});

describe("what survives a reload", () => {
	test("the history comes back, so undo still works", () => {
		const storage = memoryStorage();
		const first = createThemeOverrides(storage);
		first.set("--spectrum-accent-color-900", "#111111");
		first.set("--spectrum-gray-50", "#222222");

		const again = createThemeOverrides(storage);
		expect(again.count).toBe(2);
		expect(again.entries).toHaveLength(2);
		expect(again.history.canUndo).toBe(true);
		again.undo();
		expect(again.count).toBe(1);
	});

	test("a history whose halves disagree is dropped rather than half-trusted", () => {
		const storage = memoryStorage();
		const first = createThemeOverrides(storage);
		first.set("--spectrum-accent-color-900", "#111111");
		const saved = JSON.parse(storage.getItem(OVERRIDES_STORAGE_KEY) as string);
		// a file edited by hand, or written by a version that recorded one and not the other
		saved.entries = [];
		storage.setItem(OVERRIDES_STORAGE_KEY, JSON.stringify(saved));

		const again = createThemeOverrides(storage);
		// the theme is kept; only the stack is given up
		expect(again.count).toBe(1);
		expect(again.entries).toHaveLength(0);
		expect(again.history.canUndo).toBe(false);
	});

	test("a theme saved before the clock existed loads and reads as unrecorded", () => {
		const storage = memoryStorage({
			[OVERRIDES_STORAGE_KEY]: JSON.stringify({
				themes: [{ id: "theme-0", name: "Old", items: [{ name: "--spectrum-gray-50", value: "red", scope: "all" }] }],
				activeId: "theme-0",
			}),
		});
		const store = createThemeOverrides(storage);
		expect(store.count).toBe(1);
		expect(store.active.createdAt).toBe(0);
		expect(exportImba(store.list)).toContain("--spectrum-gray-50: red");
	});
});

describe("importing a theme file", () => {
	test("the file's own note wins over the file name", () => {
		const store = createThemeOverrides(null);
		const text = exportImba([{ name: "--spectrum-gray-50", value: "red", scope: "all" }], new Date(), "x", {
			name: "Midnight",
			createdAt: Date.parse("2026-01-02T03:04:05.000Z"),
			updatedAt: Date.parse("2026-02-02T00:00:00.000Z"),
			count: 1,
		});
		store.import(text, "whatever-the-file-was-called");
		expect(store.name).toBe("Midnight");
		// a theme that leaves and comes home is the same theme, made on the same day
		expect(store.active.createdAt).toBe(Date.parse("2026-01-02T03:04:05.000Z"));
	});

	test("a file with no note falls back to the name it was given", () => {
		const store = createThemeOverrides(null);
		store.import("global css .spectrum\n\t--spectrum-gray-50: red", "from-a-colleague");
		expect(store.name).toBe("from-a-colleague");
		expect(store.active.createdAt).toBeGreaterThan(0);
	});
});

describe("editing an override in place", () => {
	test("typing writes through but records nothing until the edit settles", () => {
		const store = createThemeOverrides(null);
		store.set("--spectrum-gray-50", "#111111");
		const steps = store.entries.length;

		for (const v of ["#2", "#22", "#222", "#2222", "#22222", "#222222"]) {
			store.editLive("--spectrum-gray-50", v, "all");
		}
		// the page has the new value already...
		expect(store.lookup("--spectrum-gray-50", "all")).toBe("#222222");
		// ...and the history is untouched, or one edit would be twelve of its twenty-five steps
		expect(store.entries).toHaveLength(steps);

		store.commitEdit("--spectrum-gray-50", "all", "#111111");
		expect(store.entries).toHaveLength(steps + 1);
	});

	test("the committed step undoes to the value before the edit, not past it", () => {
		const store = createThemeOverrides(null);
		store.set("--spectrum-gray-50", "#111111");
		store.editLive("--spectrum-gray-50", "#222222", "all");
		store.commitEdit("--spectrum-gray-50", "all", "#111111");

		store.undo();
		expect(store.lookup("--spectrum-gray-50", "all")).toBe("#111111");
		store.redo();
		expect(store.lookup("--spectrum-gray-50", "all")).toBe("#222222");
	});

	test("an override made by editing undoes away entirely", () => {
		const store = createThemeOverrides(null);
		store.editLive("--spectrum-gray-75", "#444444", "all");
		store.commitEdit("--spectrum-gray-75", "all", "");
		expect(store.count).toBe(1);
		store.undo();
		expect(store.count).toBe(0);
	});

	test("committing an unchanged value records nothing", () => {
		const store = createThemeOverrides(null);
		store.set("--spectrum-gray-50", "#111111");
		const steps = store.entries.length;
		store.commitEdit("--spectrum-gray-50", "all", "#111111");
		expect(store.entries).toHaveLength(steps);
	});

	test("half a value is not a value, so nothing is written yet", () => {
		const store = createThemeOverrides(null);
		store.set("--spectrum-gray-50", "#111111");
		store.editLive("--spectrum-gray-50", "", "all");
		// the last valid thing typed is what stands
		expect(store.lookup("--spectrum-gray-50", "all")).toBe("#111111");
	});

	test("renaming moves the override rather than copying it", () => {
		const store = createThemeOverrides(null);
		store.set("--spectrum-gray-50", "#111111");
		store.renameOverride("--spectrum-gray-50", "--spectrum-gray-75", "all");
		expect(store.lookup("--spectrum-gray-50", "all")).toBeNull();
		expect(store.lookup("--spectrum-gray-75", "all")).toBe("#111111");
		expect(store.count).toBe(1);
	});

	test("moving scope carries the value, and says when it would land on something", () => {
		const store = createThemeOverrides(null);
		store.set("--spectrum-gray-50", "#111111");
		expect(store.clashesAt("--spectrum-gray-50", "light")).toBe(false);
		store.moveScope("--spectrum-gray-50", "all", "light");
		expect(store.lookup("--spectrum-gray-50", "all")).toBeNull();
		expect(store.lookup("--spectrum-gray-50", "light")).toBe("#111111");

		// now something is in the way, which is what the page confirms before allowing
		store.set("--spectrum-gray-50", "#333333", "all");
		expect(store.clashesAt("--spectrum-gray-50", "light")).toBe(true);
		store.moveScope("--spectrum-gray-50", "all", "light");
		expect(store.lookup("--spectrum-gray-50", "light")).toBe("#333333");
		expect(store.count).toBe(1);
	});
});
