import { describe, expect, test } from "bun:test";
import { isStateTreeNode } from "mobx-state-tree";
import { isIconName, loadIcon, parseSvg, setIconBaseUrl } from "../src/components/icon/icon-loader";
import { applyLanguage, createTheme, isCjkLanguage, STORAGE_KEY, ThemeModel } from "../src/theme/theme.imba";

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
		expect(theme.resolvedColor).toBe("light");
		theme.setPrefersDark(true);
		expect(theme.resolvedColor).toBe("dark");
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
		const off = theme.subscribe((state) => seen.push(`${state.color}/${theme.resolvedColor}`));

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

	test("parseSvg keeps a flag's own colors when asked, and makes its ids its own", () => {
		const svg =
			'<svg viewBox="0 0 640 480"><defs><linearGradient id="a"><stop stop-color="#fff"/></linearGradient>' +
			'<path id="s" d="M0 0h1v1z"/></defs><path fill="#012169" d="M0 0h640v480H0z"/>' +
			'<path fill="url(#a)" d="M1 1"/><use href="#s"/><use href="https://evil.test/x.svg#s"/>' +
			'<path fill="url(https://evil.test/#a)" d="M2 2"/><path fill="red;x" d="M3 3"/></svg>';
		// by default, colors go: the text's color draws it
		expect(parseSvg(svg)?.body).not.toContain("#012169");
		const flag = parseSvg(svg, { colors: true, ids: "flags-gb" });
		expect(flag?.body).toBe(
			'<defs><linearGradient id="flags-gb-a"><stop stop-color="#fff"/></linearGradient>' +
				'<path id="flags-gb-s" d="M0 0h1v1z"/></defs><path fill="#012169" d="M0 0h640v480H0z"/>' +
				'<path fill="url(#flags-gb-a)" d="M1 1"/><use href="#flags-gb-s"/>' +
				'<path d="M2 2"/><path d="M3 3"/>',
		);
	});

	test("parseSvg keeps only drawing elements and safe attributes, whatever the quoting", () => {
		const icon = parseSvg(
			`<svg viewBox='0 0 20 20'><g onclick='x()' onmouseover=x><path d='M1 1' fill='none' stroke="#000"/></g>` +
				`<foreignObject><div onclick="x()">hi</div></foreignObject><a href="javascript:x()"><rect width="2" height="2"/></a>` +
				`<use href="https://evil.test/i.svg#x"/><circle r="1" clip-path="url(https://evil.test/#c)"/><circle r="2" clip-path="url(#c)"/>` +
				`<style>*{}</style><!-- <script>x()</script> --></svg>`,
		);
		expect(icon?.viewBox).toBe("0 0 20 20");
		expect(icon?.body).toBe(
			'<g><path d="M1 1" fill="none"/></g><rect width="2" height="2"/><circle r="1"/><circle r="2" clip-path="url(#c)"/>',
		);
	});
});

describe("language", () => {
	test("isCjkLanguage goes by the primary subtag", () => {
		for (const c of ["ja", "zh", "zh-Hant", "ko-KR", "ZH_cn"]) expect(isCjkLanguage(c)).toBe(true);
		for (const c of ["en", "de", "es-419", "", "jav"]) expect(isCjkLanguage(c)).toBe(false);
	});
	test("applyLanguage sets lang and the CJK font class", () => {
		const classes = new Set<string>();
		const attrs: Record<string, string> = {};
		const root = {
			setAttribute: (k: string, v: string) => (attrs[k] = v),
			classList: { toggle: (c: string, on: boolean) => (on ? classes.add(c) : classes.delete(c)) },
		} as unknown as Element;
		applyLanguage("ja", root);
		expect(attrs.lang).toBe("ja");
		expect(classes.has("lang-cjk")).toBe(true);
		applyLanguage("de", root);
		expect(attrs.lang).toBe("de");
		expect(classes.has("lang-cjk")).toBe(false);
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

describe("each Icon's ids are its own", () => {
	test("ids, url() and href references, and SMIL timings all get the prefix", async () => {
		const { scopeIds } = await import("../src/components/icon/icon-loader");
		const body =
			'<circle id="a" fill="url(#g)"/><linearGradient id="g"/><use href="#a"/>' +
			'<animate id="spinner_x" begin="0;spinner_y.end-0.5s"/><animate id="spinner_y" begin="spinner_x.end"/>';
		const out = scopeIds(body, "i7");
		expect(out).toContain('id="i7-a"');
		expect(out).toContain("url(#i7-g)");
		expect(out).toContain('href="#i7-a"');
		expect(out).toContain('begin="0;i7-spinner_y.end-0.5s"');
		expect(out).toContain('begin="i7-spinner_x.end"');
		expect(out).not.toMatch(/\sid="(a|g|spinner_x|spinner_y)"/);
	});

	test("a reference to an id the drawing doesn't have is left alone, and a drawing with no ids is unchanged", async () => {
		const { scopeIds } = await import("../src/components/icon/icon-loader");
		expect(scopeIds('<path d="M0 0"/>', "i1")).toBe('<path d="M0 0"/>');
		expect(scopeIds('<g id="a" fill="url(#elsewhere)"/>', "i1")).toContain("url(#elsewhere)");
	});

	test("every spinner's timings name only its own ids, so the prefix reaches them all", async () => {
		const { SPINNERS } = await import("../src/lib/spinners.generated");
		const { scopeIds } = await import("../src/components/icon/icon-loader");
		for (const [name, icon] of Object.entries(SPINNERS)) {
			const out = scopeIds(icon.body, "i9");
			const ids = new Set([...out.matchAll(/\sid="([\w-]+)"/g)].map((m) => m[1]));
			for (const m of out.matchAll(/(?:^|[;\s"])([\w-]+)\.(?:begin|end)\b/g)) {
				expect({ name, ref: m[1], known: ids.has(m[1] as string) }).toEqual({ name, ref: m[1], known: true });
			}
		}
	});
});
