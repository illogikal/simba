import { describe, expect, test } from "bun:test";
import { isStateTreeNode } from "mobx-state-tree";
import { isIconName, loadIcon, parseSvg, setIconBaseUrl } from "../src/components/icon/icon-loader";
import { createTheme, STORAGE_KEY, ThemeModel } from "../src/theme/theme.imba";

function fakeRoot() {
	const classes = new Set(["app", "spectrum--dark", "spectrum--large"]);
	const attrs: Record<string, string> = {};
	const root = {
		classList: {
			remove: (...c: string[]) => {
				for (const x of c) classes.delete(x);
			},
			add: (...c: string[]) => {
				for (const x of c) classes.add(x);
			},
		},
		setAttribute: (k: string, v: string) => {
			attrs[k] = v;
		},
	} as unknown as Element;
	return { root, classes, attrs };
}

function memoryStorage(initial: Record<string, string> = {}) {
	const data = { ...initial };
	return {
		data,
		getItem: (k: string) => data[k] ?? null,
		setItem: (k: string, v: string) => {
			data[k] = v;
		},
	};
}

describe("theme store (mobx-state-tree)", () => {
	test("is a mobx-state-tree model with the settings as its snapshot", () => {
		const theme = createTheme({}, null);
		expect(isStateTreeNode(theme)).toBe(true);
		expect(theme.state).toEqual({ color: "system", scale: "medium", dir: "ltr", express: false });
	});

	test("classes for each setting, resolving system from prefers-color-scheme", () => {
		const theme = ThemeModel.create({ color: "dark", scale: "large", express: true });
		expect(theme.classes).toEqual(["spectrum", "spectrum--dark", "spectrum--large", "spectrum--express"]);

		theme.set("color", "system");
		theme.setPrefersDark(false);
		expect(theme.resolved_color).toBe("light");
		theme.setPrefersDark(true);
		expect(theme.resolved_color).toBe("dark");
	});

	test("apply writes classes and dir, keeps unrelated classes, and follows later changes", () => {
		const theme = createTheme({ color: "light" }, null);
		const { root, classes, attrs } = fakeRoot();

		const dispose = theme.apply(root);
		expect([...classes].sort()).toEqual(["app", "spectrum", "spectrum--light", "spectrum--medium"]);
		expect(attrs.dir).toBe("ltr");

		theme.set("dir", "rtl");
		theme.set("scale", "large");
		expect(attrs.dir).toBe("rtl");
		expect(classes.has("spectrum--large")).toBe(true);
		expect(classes.has("spectrum--medium")).toBe(false);

		dispose();
		theme.set("color", "dark");
		expect(classes.has("spectrum--dark")).toBe(false);
	});

	test("subscribe fires on visible changes, including the system scheme", () => {
		const theme = createTheme({ color: "system" }, null);
		theme.setPrefersDark(false);
		const seen: string[] = [];
		const off = theme.subscribe((state) => seen.push(`${state.color}/${theme.resolved_color}`));

		theme.setPrefersDark(true);
		theme.set("color", "light");
		theme.set("color", "light");
		off();
		theme.set("color", "dark");
		expect(seen).toEqual(["system/dark", "light/light"]);
	});

	test("invalid values are ignored", () => {
		const theme = createTheme({ color: "purple" as any, scale: "huge" as any }, null);
		expect(theme.state.color).toBe("system");
		expect(theme.state.scale).toBe("medium");
		theme.set("dir", "sideways" as any);
		expect(theme.dir).toBe("ltr");
	});

	test("loads from and saves to storage, ignoring broken data", () => {
		const storage = memoryStorage({ [STORAGE_KEY]: JSON.stringify({ color: "dark", scale: "nope", extra: 1 }) });
		const theme = createTheme({}, storage);
		expect(theme.state).toEqual({ color: "dark", scale: "medium", dir: "ltr", express: false });

		theme.set("express", true);
		expect(JSON.parse(storage.data[STORAGE_KEY]!)).toEqual({
			color: "dark",
			scale: "medium",
			dir: "ltr",
			express: true,
		});

		expect(createTheme({}, memoryStorage({ [STORAGE_KEY]: "{not json" })).state.color).toBe("system");
	});
});

describe("icons", () => {
	test("names are plain words only", () => {
		expect(isIconName("Edit")).toBe(true);
		expect(isIconName("../secret")).toBe(false);
		expect(isIconName("")).toBe(false);
	});

	test("parseSvg keeps the viewBox and drops fills and scripts", () => {
		const icon = parseSvg(
			`<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M1 1" fill="var(--iconPrimary, #222)" onclick="x()"/><script>alert(1)</script></svg>`,
		);
		expect(icon).toEqual({ viewBox: "0 0 20 20", body: '<path d="M1 1"/>' });
		expect(parseSvg("not svg")).toBeNull();
	});
});

describe("failures don't stick", () => {
	test("the theme starts when reading localStorage throws (sandboxed frames)", async () => {
		const original = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
		Object.defineProperty(globalThis, "localStorage", {
			configurable: true,
			get() {
				throw new DOMException("denied", "SecurityError");
			},
		});
		try {
			expect(createTheme({ color: "dark" }).color).toBe("dark");
		} finally {
			if (original) Object.defineProperty(globalThis, "localStorage", original);
			else delete (globalThis as { localStorage?: unknown }).localStorage;
		}
	});

	test("an icon that failed to load (network error) is fetched again next time", async () => {
		const realFetch = globalThis.fetch;
		let calls = 0;
		globalThis.fetch = (async () => {
			calls++;
			if (calls === 1) throw new TypeError("offline");
			return new Response('<svg viewBox="0 0 20 20"><path d="M0 0"/></svg>');
		}) as unknown as typeof fetch;
		try {
			setIconBaseUrl("https://icons.test");
			expect(await loadIcon("Retry")).toBeNull();
			expect((await loadIcon("Retry"))?.body).toContain("<path");
			expect(calls).toBe(2);
		} finally {
			globalThis.fetch = realFetch;
			setIconBaseUrl("/icons");
		}
	});
});

describe("theme store conventions", () => {
	test("set / update / reset work like the component stores", () => {
		const theme = createTheme({}, null);
		expect(theme.set("color", "dark")).toBe(true);
		expect(theme.set("color", "purple")).toBe(false); // not an option: ignored
		expect(theme.color).toBe("dark");
		expect(theme.set("color", null)).toBe(true); // null restores the default
		expect(theme.color).toBe("system");
		theme.update({ scale: "large", dir: "rtl", nope: 1 } as never);
		expect([theme.scale, theme.dir]).toEqual(["large", "rtl"]);
		theme.reset();
		expect(theme.state).toEqual({ color: "system", scale: "medium", dir: "ltr", express: false });
	});
});
