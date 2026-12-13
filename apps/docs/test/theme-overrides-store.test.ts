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
		saved.items.push({ name: "oops", value: "red", scope: "all" }, { name: "--x", value: "red", scope: "sideways" });
		const reloaded = createThemeOverrides(memoryStorage({ [OVERRIDES_STORAGE_KEY]: JSON.stringify(saved) }));
		expect(reloaded.name).toBe("Ocean");
		expect(reloaded.count).toBe(1);
		expect(reloaded.lookup("--spectrum-accent-color-900", "all")).toBe("#3b63fb");
	});

	test("a theme file loads back in, so an exported theme can be taken up again", () => {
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
