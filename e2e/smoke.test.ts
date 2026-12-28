/**
 * Browser smoke test of the built docs site: `bun run build && bun run e2e`.
 * Needs Chromium once: `bunx playwright install chromium`.
 *
 * Opens every page and every component page in Chromium, fails on any page error or console
 * error, checks that the code editor highlights Imba, and that a Button with an internal href navigates through the router without
 * reloading the page while external links keep their href.
 */
import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { type Browser, chromium, type Page } from "playwright";
import { GUIDES } from "../apps/docs/src/docs/guides";
import { loadAllDocs } from "../apps/docs/src/docs/registry";
import type { DocSpec } from "../apps/docs/src/docs/spec";
import { componentIdOf, isImbaElement } from "../packages/components/src/lib/dom";
import { waitForCondition } from "../packages/components/src/lib/wait";
import { groupColors, matchFileSnapshot, snapshotIds } from "./file-snapshot";

const docs = await loadAllDocs();

const PORT = 4499;
const base = `http://localhost:${PORT}`;
let server: ReturnType<typeof Bun.spawn>;
let browser: Browser;

beforeAll(async () => {
	if (!existsSync(resolve(import.meta.dir, "../apps/docs/public/assets/manifest.json"))) {
		throw new Error("No docs build: run `bun run build` before `bun run e2e`");
	}
	server = Bun.spawn(["bun", "server.ts"], {
		cwd: resolve(import.meta.dir, "../apps/docs"),
		env: { ...process.env, NODE_ENV: "production", PORT: String(PORT) },
		stdout: "ignore",
	});
	for (let i = 0; i < 50; i++) {
		if (
			await fetch(base).then(
				(r) => r.ok,
				() => false,
			)
		)
			break;
		await Bun.sleep(100);
	}
	// `--disable-dev-shm-usage`: Chromium puts its shared memory in /dev/shm, which is small in
	// a container. Once it fills, every new page fails with "Failed to create browser context"
	// — which looks like a broken test rather than a full disk, and lands on whichever test
	// happens to be running when the run has opened enough pages.
	browser = await chromium.launch({ args: ["--disable-dev-shm-usage"] });
	// every page the tests open counts its requests, for `settle`
	const newPage = browser.newPage.bind(browser);
	browser.newPage = async (options) => {
		const page = await newPage(options);
		track(page);
		return page;
	};
	const newContext = browser.newContext.bind(browser);
	browser.newContext = async (options) => {
		const context = await newContext(options);
		context.on("page", track);
		return context;
	};
});

/** Requests each page has open, and how many it has started, for `settle`. */
const traffic = new WeakMap<Page, { open: number; started: number }>();

function track(page: Page): void {
	if (traffic.has(page)) return;
	const count = { open: 0, started: 0 };
	traffic.set(page, count);
	page.on("request", () => {
		count.open++;
		count.started++;
	});
	const done = () => {
		count.open = Math.max(0, count.open - 1);
	};
	page.on("requestfinished", done);
	page.on("requestfailed", done);
}

/**
 * Waits until the page has nothing loading and nothing left to do: no request open, then the
 * main thread idle and a frame drawn, with no new request started meanwhile.
 *
 * Playwright's "networkidle" waits for 500 ms with no traffic, every time — about 1,400 times
 * a run. This waits only as long as the page is actually busy. The idle callback is what
 * stands in for the half second: a lazily loaded chunk that is still being run, and will ask
 * for the next one when it is done, keeps the main thread busy, so the callback waits for it.
 */
async function settle(page: Page, timeout = 15_000): Promise<void> {
	const count = traffic.get(page);
	if (!count) return page.waitForLoadState("networkidle");
	const end = Date.now() + timeout;
	while (Date.now() < end) {
		if (count.open > 0) {
			await Bun.sleep(20);
			continue;
		}
		const started = count.started;
		await page.evaluate(
			() =>
				new Promise<void>((done) =>
					requestIdleCallback(() => requestAnimationFrame(() => setTimeout(done, 30)), { timeout: 2000 }),
				),
		);
		if (count.open === 0 && count.started === started) return;
	}
	throw new Error(`the page was still loading after ${timeout} ms`);
}

afterAll(async () => {
	await browser?.close();
	server?.kill();
});

/** Opens `path` and collects page errors and console errors until the test ends. */
async function open(path: string): Promise<{ page: Page; errors: string[] }> {
	// A context of its own per page, closed with that page. `browser.newPage()` makes one too,
	// but a run of this size then leaves a couple of hundred of them about: somewhere past the
	// hundred and fiftieth Chromium answers "Failed to create browser context", and whichever
	// test is running looks broken. It is tied to the page rather than cleaned up in an
	// afterEach, because the tests run multiple at a time and an afterEach would be closing
	// contexts that another test is still using.
	const context = await browser.newContext();
	const page = await context.newPage();
	page.once("close", () => void context.close().catch(() => {}));
	const errors: string[] = [];
	page.on("pageerror", (e) => errors.push(e.message));
	page.on("console", (m) => {
		if (m.type() === "error") errors.push(m.text());
	});
	await page.goto(base + path);
	await settle(page);
	return { page, errors };
}

// Picks a preset from the docs page's toolbar, a simba Picker: its button is named by the
// "Preset" label beside it, and its rows are options in the list it opens.
async function pickPreset(page: Page, label: string): Promise<void> {
	await page.getByRole("button", { name: /^Preset / }).click();
	await page
		.locator(".spectrum-Picker-popup [role=listbox]:visible")
		.getByRole("option", { name: label, exact: true })
		.click();
	await page.waitForTimeout(200);
}

/** The Showcase page's templates, by the key its tabs (and `?tab=`) use. */
const SHOWCASE_TABS = [
	"login",
	"mail",
	"dashboard",
	"cards",
	"playground",
	"forms",
	"music",
	"checkout",
	"files",
	"admin",
	"settings",
];

const pages = [
	"/get-started",
	"/preview",
	"/preview?view=presets",
	"/variables",
	"/colors",
	"/theme",
	"/form-submit",
	"/why",
	"/showcase",
	"/layouts",
	...docs.map((d) => `/components/${d.id}`),
];

describe("every picker reads its own pack", () => {
	// Thirteen aliases, each DataPicker with a different `kind`. The failure this guards against
	// is not a crash: every alias worked, on the wrong list. `<StatePicker value="CA">` showed
	// "Canada" — a real place, a plausible name, the countries pack. Nothing else in the suite
	// could see it, because the only difference is which rows the field resolves against.
	//
	// The expected words are what each pack's own data says, with one twist worth knowing: the
	// country and time-zone rows are named by the browser from CLDR, so these assert that the
	// engine's names arrive too, not just that a row was found.
	const EXPECTED: [string, string][] = [
		["CountryPicker", "United States"],
		["StatePicker", "California"],
		["ProvincePicker", "Ontario"],
		["TimeZonePicker", "New York (GMT-05:00)"],
		["ContinentPicker", "Europe"],
		["RegionPicker", "Northern Europe"],
		["ColorNamePicker", "steelblue"],
		["UnitPicker", "rem — the root font size"],
		["MeasurePicker", "kilometer"],
		["NatoPicker", "Sierra"],
		["BloodTypePicker", "O positive"],
		["PrefixPicker", "Dr"],
		["SuffixPicker", "PhD"],
		["CurrencyPicker", "Euro"],
		// a language is named in itself, then in the page's language (`names`, default `both`)
		["LanguagePicker", "日本語 — Japanese"],
		["CalendarSystemPicker", "Buddhist Calendar"],
		["NumberingSystemPicker", "arab — ٠١٢٣٤٥٦٧٨٩"],
		["CollationPicker", "pinyin"],
		["KeyboardKeyPicker", "ArrowUp"],
		["DialingCodePicker", "United Kingdom (+44)"],
	];

	test("each one shows a row from the pack it is named for", async () => {
		const { page, errors } = await open("/data");
		const rows = await page.locator(".docs-Data-pickers > li").all();
		expect(rows).toHaveLength(EXPECTED.length);
		const got: [string, string][] = [];
		for (const row of rows) {
			const tag = ((await row.locator(".docs-Data-tag").innerText()) ?? "").replace(/[<>]/g, "");
			got.push([tag, await row.locator("input").inputValue()]);
		}
		expect(got).toEqual(EXPECTED);
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("docs site", () => {
	for (const path of pages) {
		test(`${path} renders without errors`, async () => {
			const { page, errors } = await open(path);
			expect(await page.locator("app-root").count()).toBe(1);
			expect(errors).toEqual([]);
			await page.close();
		});
	}

	test("every preset of every component is on the page at once, each with its label", async () => {
		const { page, errors } = await open("/preview?view=presets");
		const cells = page.locator(".docs-PresetCell");
		// The two reads below used to happen a moment apart — the labels, then the count — and this
		// page draws in waves: 628 cells expected against 472 labels, 571, 628, depending on what
		// else the run was doing. Neither number was wrong; they were taken at different times.
		// So wait until a poll finds every cell labelled, and only then compare the two.
		const labelled = await waitForCondition(
			async () => {
				const total = await cells.count();
				if (total < docs.length) return false;
				const named = await page
					.locator(".docs-PresetCell-label")
					.evaluateAll((els) => els.filter((el) => (el.textContent ?? "").trim().length > 0).length);
				return named === total;
			},
			{ timeout: 20000 },
		);
		expect(labelled).toBe(true);
		const labels = await page.locator(".docs-PresetCell-label").allTextContents();
		expect(await cells.count()).toBeGreaterThanOrEqual(docs.length);
		expect(labels.filter((l) => l.trim().length > 0).length).toBe(await cells.count());
		// nothing is left empty: every stage drew its component
		expect(await page.locator(".docs-PresetCell-stage:empty").count()).toBe(0);
		expect(errors).toEqual([]);
		await page.close();
	});

	// `isImbaElement` reads `__F`, and `componentIdOf` drops the two hashed segments Imba adds to a
	// tag name. Both are assumptions about Imba's internals, and both fail **silently**: an outline
	// would simply stop picking components out, with nothing to say why. So the shapes are taken
	// from a real rendered page and the real functions asked about them.
	//
	// If this fails after an Imba upgrade, that is what it is for. The verdict below carries the
	// explanation rather than a bare `expected 0 to be greater than 0`, because the person reading
	// it will not be the person who wrote this.
	test("a rendered component is still recognisable as one", async () => {
		const { page, errors } = await open("/components/button");
		const nodes = await page.locator(".docs-Stage-canvas").evaluateAll((stages) => {
			const stage = stages[0] as HTMLElement;
			return [...stage.querySelectorAll("*")].map((el) => ({
				tagName: el.tagName,
				__F: (el as unknown as { __F?: unknown }).__F,
			}));
		});
		const ids = docs.map((d) => d.id);
		const imba = nodes.filter((n) => isImbaElement(n));
		const roots = nodes.map((n) => componentIdOf(n as unknown as Element, ids)).filter(Boolean);
		// the installed version, not the range: the root package.json says `catalog:`, and a
		// message reading "under imba catalog:" would help nobody
		const version = JSON.parse(
			readFileSync(resolve(import.meta.dir, "../node_modules/imba/package.json"), "utf8"),
		).version;
		const under = `under imba ${version}. See "lib/dom.ts" in COMPONENT_NOTES.md.`;

		const verdict =
			nodes.length === 0
				? `the Button preview rendered nothing, so this test proves neither assumption ${under}`
				: imba.length === 0
					? `Imba no longer puts __F on the elements it makes, so isImbaElement answers no for everything and nothing can be outlined or measured ${under}`
					: imba.length === nodes.length
						? `every element now looks like one of Imba's, so __F no longer distinguishes them ${under}`
						: !roots.includes("button")
							? `a tag name no longer ends in two hashed segments, so componentIdOf cannot tell a component from its parts — the tags seen were ${nodes.map((n) => n.tagName.toLowerCase()).join(", ")} ${under}`
							: roots.length >= imba.length
								? `a component's internal <self> roots are being counted as components ${under}`
								: "ok";
		expect(verdict).toBe("ok");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a toolbar is one Tab stop; the arrow keys move inside it, and leave a text field's caret alone", async () => {
		const { page, errors } = await open("/components/toolbar");
		const toolbar = page.locator(".docs-Stage-canvas [role=toolbar]");
		const stops = () => toolbar.locator('[tabindex="0"]').count();
		expect(await stops()).toBe(1);
		const active = () => page.evaluate(() => document.activeElement?.getAttribute("aria-label") ?? "");
		await toolbar.locator("[data-simba-toolbar]").first().focus();
		expect(await active()).toBe("Bold");
		await page.keyboard.press("ArrowRight");
		expect(await active()).toBe("Italic");
		await page.keyboard.press("End");
		expect(await page.evaluate(() => document.activeElement?.tagName)).toBe("INPUT");
		// in the search field the arrows move the caret, not the focus
		await page.keyboard.type("abc");
		await page.keyboard.press("ArrowLeft");
		expect(await page.evaluate(() => (document.activeElement as HTMLInputElement).selectionStart)).toBe(2);
		await page.keyboard.press("Home");
		expect(await page.evaluate(() => document.activeElement?.tagName)).toBe("INPUT");
		// still one stop, now the last one used
		expect(await stops()).toBe(1);
		await page.keyboard.press("Shift+Tab");
		await page.keyboard.press("Tab");
		expect(await page.evaluate(() => document.activeElement?.tagName)).toBe("INPUT");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a toolbar's shortcuts press its buttons from the page, never while typing, and say so", async () => {
		const shortcuts = encodeURIComponent("mod+b=bold, mod+i=italic, mod+u=underline");
		const { page, errors } = await open(`/components/toolbar?label=Formatting&shortcuts=${shortcuts}`);
		const canvas = page.locator(".docs-Stage-canvas");
		// the keys are announced on the buttons themselves; Chromium here is not on a Mac
		expect(
			await canvas
				.locator("[aria-keyshortcuts]")
				.evaluateAll((els) =>
					els.map((el) => `${el.getAttribute("aria-label")} ${el.getAttribute("aria-keyshortcuts")}`),
				),
		).toEqual(["Bold Control+B", "Italic Control+I", "Underline Control+U"]);
		await page.evaluate(() => {
			const w = window as any;
			w.__pressed = [];
			for (const b of document.querySelectorAll(".docs-Stage-canvas .spectrum-ActionButton-host button"))
				b.addEventListener("click", () => w.__pressed.push(b.getAttribute("aria-label")));
		});
		// from anywhere on the page
		await page.locator("h1").first().click();
		await page.keyboard.press("Control+b");
		await page.keyboard.press("Control+i");
		// a key without its modifier is not the shortcut
		await page.keyboard.press("u");
		expect(await page.evaluate(() => (window as any).__pressed)).toEqual(["Bold", "Italic"]);
		// the demo's buttons are toggles, and the sample text under the toolbar shows what they did
		// (once the page has drawn the press: wait for it rather than read at once)
		await page.waitForFunction(
			() =>
				[...document.querySelectorAll(".docs-Stage-canvas .spectrum-ActionButton-host button")]
					.map((el) => el.getAttribute("aria-pressed"))
					.join() === "true,true,false",
			undefined,
			{ timeout: 5000 },
		);
		expect(
			await canvas.locator("textarea").evaluate((el) => {
				const s = getComputedStyle(el);
				return [s.fontWeight, s.fontStyle, s.textDecorationLine];
			}),
		).toEqual(["700", "italic", "none"]);
		// not while typing, even in the toolbar's own search
		await canvas.locator(".spectrum-Search input").focus();
		await page.keyboard.press("Control+u");
		expect(await page.evaluate(() => (window as any).__pressed)).toEqual(["Bold", "Italic"]);
		// the tooltip shows the keys after the label
		await canvas.locator("[data-action=bold] button").focus();
		await page.locator(".spectrum-Tooltip-shortcut:visible").first().waitFor();
		expect(await page.locator(".spectrum-Tooltip-shortcut:visible").first().innerText()).toBe("Ctrl+B");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a toolbar fills in its controls' size, and moves buttons that don't fit into a More menu", async () => {
		const keys = encodeURIComponent("mod+u=underline");
		const { page, errors } = await open(`/components/toolbar?size=L&overflow=true&shortcuts=${keys}`);
		const toolbar = page.locator(".docs-Stage-canvas [role=toolbar]");
		// every control that was given no size of its own takes the toolbar's
		const sizes = await toolbar.evaluate((el) =>
			[...el.querySelectorAll(".spectrum-ActionButton, .spectrum-Search")].map(
				(x) => /size(\w+)/.exec(x.className)?.[1],
			),
		);
		expect(new Set(sizes)).toEqual(new Set(["L"]));
		// narrow the toolbar: the last buttons move into the menu, in their order
		await toolbar.evaluate((el) => {
			(el.parentElement as HTMLElement).style.maxInlineSize = "600px";
		});
		await page.waitForTimeout(400);
		const moved = await toolbar.locator("[data-simba-moved]").count();
		expect(moved).toBeGreaterThan(0);
		await toolbar.locator(".spectrum-Toolbar-more button").click();
		await page.waitForTimeout(300);
		// the demo's buttons are toggles, so their rows are checkboxes in the menu
		const rows = await page.getByRole("menuitemcheckbox").allTextContents();
		expect(rows.length).toBe(moved);
		// the row names the button, and a bound one shows its keys at the end of the row
		const last = page.getByRole("menuitemcheckbox").last();
		expect(await last.locator(".spectrum-Menu-itemLabel").innerText()).toBe("Underline");
		expect(await last.locator(".spectrum-Menu-itemValue").innerText()).toBe("Ctrl+U");
		// the demo's buttons are toggles: the row says whether its button is on, and follows it
		expect(await last.getAttribute("aria-checked")).toBe("false");
		await last.click();
		await page.waitForFunction(
			() =>
				document.querySelector(".docs-Stage-canvas [data-action=underline] button")?.getAttribute("aria-pressed") ===
				"true",
		);
		// picking a row closes the menu; open it again once it has gone, and the row is ticked
		await page.getByRole("menuitemcheckbox").first().waitFor({ state: "hidden" });
		await toolbar.locator(".spectrum-Toolbar-more button").click();
		const ticked = page.getByRole("menuitemcheckbox").last();
		await ticked.waitFor();
		expect(await ticked.getAttribute("aria-checked")).toBe("true");
		// and nothing sticks out past the toolbar's edge
		expect(
			await toolbar.evaluate((el) => {
				const box = el.getBoundingClientRect();
				return [...el.children].every((c) => c.getBoundingClientRect().right <= box.right + 1);
			}),
		).toBe(true);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("following a link in the narrow site menu moves focus to the new page's heading", async () => {
		const context = await browser.newContext({ viewport: { width: 420, height: 800 } });
		const page = await context.newPage();
		await page.goto(`${base}/components/button`);
		await settle(page);
		const menu = page.getByRole("banner").getByRole("button", { name: "Menu" });
		await menu.click();
		await page.waitForTimeout(300);
		expect(await menu.getAttribute("aria-expanded")).toBe("true");
		await page.getByRole("link", { name: "Badge" }).click();
		await page.waitForFunction(() => document.activeElement?.tagName === "H1");
		expect(await page.evaluate(() => document.activeElement?.textContent?.trim())).toBe("Badge");
		expect(await menu.getAttribute("aria-expanded")).toBe("false");
		await context.close();
	});

	test("the header's switch shows the custom theme, named, or simba's own look", async () => {
		const { page, errors } = await open("/why");
		// no theme that changes anything, no switch
		expect(await page.locator(".docs-ThemeSwitcher-custom").count()).toBe(0);
		await page.evaluate(() =>
			localStorage.setItem(
				"simba:theme-overrides",
				JSON.stringify({
					themes: [
						{
							id: "t1",
							name: "Ocean",
							items: [{ name: "--spectrum-accent-color-900", value: "#c026d3", scope: "all" }],
						},
					],
					activeId: "t1",
				}),
			),
		);
		await page.reload();
		await settle(page);
		const accent = () =>
			page.evaluate(() =>
				getComputedStyle(document.documentElement).getPropertyValue("--spectrum-accent-color-900").trim(),
			);
		const custom = page.getByRole("switch", { name: "Use “Ocean”" });
		expect(await custom.isChecked()).toBe(true);
		expect(await accent()).toBe("#c026d3");

		await custom.click();
		await page.waitForFunction(
			() =>
				getComputedStyle(document.documentElement).getPropertyValue("--spectrum-accent-color-900").trim() !== "#c026d3",
		);
		// off stays off across a reload, and the theme itself is kept
		await page.reload();
		await settle(page);
		expect(await custom.isChecked()).toBe(false);
		expect(await page.evaluate(() => localStorage.getItem("simba:theme-overrides"))).toContain("#c026d3");

		await custom.click();
		await page.waitForFunction(
			() =>
				getComputedStyle(document.documentElement).getPropertyValue("--spectrum-accent-color-900").trim() === "#c026d3",
		);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a theme made in the color studio applies across the site and exports as one file", async () => {
		const { page, errors } = await open("/colors");
		const accent = () =>
			page.evaluate(() =>
				getComputedStyle(document.documentElement).getPropertyValue("--spectrum-accent-color-900").trim(),
			);
		const before = await accent();

		await page.locator(".docs-Theme-form input").first().click();
		// typed, not filled: Imba's handler runs on real input events
		await page.keyboard.type("--spectrum-accent-color-900");
		await page.locator(".docs-Theme-form input").nth(1).click();
		await page.keyboard.press("ControlOrMeta+a");
		await page.keyboard.type("#c026d3");
		await page.getByRole("button", { name: "Add to theme" }).click();
		await page.waitForFunction(
			() =>
				getComputedStyle(document.documentElement).getPropertyValue("--spectrum-accent-color-900").trim() === "#c026d3",
		);

		// the file holds it, and so does another page of the site
		expect(await page.locator("pre").last().textContent()).toContain("--spectrum-accent-color-900: #c026d3");
		await page.goto(`${base}/preview`);
		await settle(page);
		expect(await accent()).toBe("#c026d3");

		await page.goto(`${base}/colors`);
		await settle(page);
		await page.getByRole("button", { name: "Clear theme" }).click();
		await page.waitForFunction(
			(was) =>
				getComputedStyle(document.documentElement).getPropertyValue("--spectrum-accent-color-900").trim() === was,
			before,
		);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the theme page: a scoped override reaches one scheme, and the variable list explains it", async () => {
		const { page, errors } = await open("/theme");
		await page.waitForSelector(".docs-VarRow");

		// The page is in tabs now: the samples and the variable list are never on screen together,
		// so setting an override and seeing what it did are two different panels.
		const show = async (name: string) => {
			await page.getByRole("tab", { name, exact: true }).click();
			await page.waitForTimeout(250);
		};
		const button = (scheme: string) =>
			page.locator(`.docs-ThemeSample.spectrum--${scheme} .spectrum-Button--accent`).first();
		const color = async (scheme: string) => {
			await show("How it looks");
			return button(scheme).evaluate((el) => getComputedStyle(el).backgroundColor);
		};
		const [lightBefore, darkBefore] = [await color("light"), await color("dark")];
		// the page answers a click within a frame or two alone, but much later under the full
		// suite's load: read the color again until it is the one expected (or 10 s pass)
		const colorBecomes = async (scheme: string, want: string) => {
			let got = "";
			for (const end = Date.now() + 10_000; Date.now() < end; await page.waitForTimeout(150)) {
				got = await color(scheme);
				if (got === want) break;
			}
			expect(got).toBe(want);
		};

		// set the accent for light only, through the variable list
		await show("Theme");
		await page.locator("input").and(page.getByLabel("Search variables")).fill("accent-background-color-default");
		await page.waitForTimeout(200);
		await page.locator(".docs-VarRow-toggle").first().click();
		const lightOnly = page.locator(".docs-VarRow-detail .docs-Field", { hasText: "Light only" }).locator("input");
		await lightOnly.fill("rgb(192, 38, 211)");
		await lightOnly.press("Enter");
		await page.waitForTimeout(400);

		await colorBecomes("light", "rgb(192, 38, 211)");
		await colorBecomes("dark", darkBefore);
		await show("Theme");
		expect(await page.locator(".docs-VarRow.is-overridden").count()).toBeGreaterThan(0);

		// the detail says what the variable is built from and which components it reaches
		const detail = await page.locator(".docs-VarRow-detail").first().innerText();
		expect(detail).toContain("button");

		// the change is one undo step, and the bar can walk it back and forward again
		expect(await page.getByRole("button", { name: "Undo" }).isEnabled()).toBe(true);
		await page.getByRole("button", { name: "Undo" }).click();
		await page.waitForTimeout(300);
		await colorBecomes("light", lightBefore);
		await page.getByRole("button", { name: "Redo" }).click();
		await page.waitForTimeout(300);
		await colorBecomes("light", "rgb(192, 38, 211)");

		// a second theme leaves the first alone, and switching back brings it back
		await show("Themes");
		await page.getByRole("button", { name: "New theme" }).click();
		await page.waitForTimeout(300);
		await colorBecomes("light", lightBefore);

		// Switching asks first only when there is a history to lose, and a new theme has none —
		// so this one goes straight through, and the next one has to be earned.
		await show("Themes");
		await page.locator(".docs-ThemeManager select").selectOption({ index: 0 });
		await page.waitForTimeout(300);
		expect(await page.locator("dialog[open]").count()).toBe(0);
		await colorBecomes("light", "rgb(192, 38, 211)");

		// now with a change behind us, switching away does ask
		await show("Theme");
		await page.locator("input").and(page.getByLabel("Search variables")).fill("accent-background-color-default");
		await page.waitForTimeout(200);
		// the row opened earlier may still be open: the theme page keeps its state across tabs.
		// (The toggle's host is not the button: `aria-expanded` is on the button inside it, so
		// the detail being there is what says the row is open.)
		if (!(await page.locator(".docs-VarRow-detail").count())) await page.locator(".docs-VarRow-toggle").first().click();
		const bothSchemes = page.locator(".docs-VarRow-detail .docs-Field", { hasText: "Both schemes" }).locator("input");
		// no Enter: filling the field fires its change, the override lands, and the row re-renders —
		// the keypress would be aimed at an input that has already been replaced
		await bothSchemes.fill("rgb(21, 128, 61)");
		// under load the row can be redrawn while the field is being filled, and the value lost
		// with the old input: wait for it to reach the dark scheme, which only this override sets
		await colorBecomes("dark", "rgb(21, 128, 61)");
		await show("Themes");
		await page.locator(".docs-ThemeManager select").selectOption({ index: 1 });
		await page.locator("dialog[open]").waitFor({ timeout: 10_000 });
		expect(await page.locator("dialog[open]").count()).toBe(1);
		await page.getByRole("button", { name: "Switch and lose history" }).click();
		await page.waitForTimeout(400);
		// the switch went through, and the theme we left keeps its overrides
		await colorBecomes("light", lightBefore);
		await show("Themes");
		await page.locator(".docs-ThemeManager select").selectOption({ index: 0 });
		await page.waitForTimeout(400);
		if (await page.locator("dialog[open]").count()) {
			await page.getByRole("button", { name: "Switch and lose history" }).click();
			await page.waitForTimeout(300);
		}
		// Both overrides came back with the theme. Light shows the light-only one rather than the
		// both-schemes one, because `.spectrum--light.spectrum--light` outranks `.spectrum.spectrum`
		// — which is the whole point of having a scope.
		await colorBecomes("light", "rgb(192, 38, 211)");
		await colorBecomes("dark", "rgb(21, 128, 61)");

		expect(errors).toEqual([]);
		await page.close();
	}, 90_000);

	test("every page that lists variables says which components a variable reaches", async () => {
		// the button claims this one through an alias: no button rule names it
		const variable = "--spectrum-accent-background-color-default";
		for (const path of ["/variables", "/theme"]) {
			const { page, errors } = await open(path);
			await page.locator("input").and(page.getByLabel("Search variables")).fill(variable);
			await page.waitForTimeout(400);
			// A variable row keeps its components behind an accordion now, so what is on screen
			// first is the count, not the names.
			const summaries = await page.locator(".docs-UsedBy:not([hidden])").allInnerTexts();
			expect(summaries.length).toBeGreaterThan(0);
			expect(summaries.every((text) => /Used by \d+ component/.test(text))).toBe(true);

			// and the names are one press away
			await page.locator(".docs-UsedBy .spectrum-Accordion-itemHeader").first().click();
			await page.waitForTimeout(250);
			expect(await page.locator(".docs-UsedBy .docs-UsedBy-chip").first().innerText()).toContain("button");
			expect(errors).toEqual([]);
			await page.close();
		}

		const { page, errors } = await open("/colors");
		await page.waitForSelector(".docs-Studio-token");
		// a nearby token carries the same labels
		expect((await page.locator(".docs-UsedBy:not([hidden])").count()) > 0).toBe(true);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("variables are listed the same way wherever they appear", async () => {
		const variable = "--spectrum-accent-color-900";
		const { page, errors } = await open("/theme");
		await page.waitForSelector(".docs-VarRow");

		// The theme page's panel no longer keeps a list of its own — its overrides and every other
		// variable are one list now, which is the strongest form of "the same kind of row". The
		// colors page still has both, so that is where the two are compared.
		await page.locator(".docs-Theme-form input").first().click();
		await page.keyboard.type(variable);
		await page.getByRole("button", { name: "Add to theme" }).click();
		await page.waitForTimeout(300);
		expect(await page.locator(".docs-ThemeTab .docs-Theme .docs-VarList").count()).toBe(0);

		await page.locator("input").and(page.getByLabel("Search variables")).fill(variable);
		await page.waitForTimeout(300);
		// the search also matches rows that only inherit from it, so pick the row that *is* it
		const rowNamed = async (where: typeof page, needsToggle: boolean) => {
			for (const row of await where.locator(".docs-VarRow").all()) {
				if ((await row.locator(".docs-VarRow-name").innerText()).trim() !== variable) continue;
				if (needsToggle && !(await row.locator(".docs-VarRow-toggle").count())) continue;
				return row;
			}
			throw new Error(`no row for ${variable}`);
		};
		const listRow = await rowNamed(page, true);
		for (const part of [".docs-VarRow-preview", ".docs-VarRow-name", ".docs-VarRow-value", ".docs-VarRow-chain"]) {
			expect(await listRow.locator(part).count()).toBe(1);
		}
		expect(await listRow.locator(".docs-VarRow-badge").count()).toBe(1); // it is overridden
		await page.close();

		// the panel's own override rows, on the page that still shows them
		const colors = await open("/colors");
		await colors.page.locator(".docs-Theme-form input").first().click();
		await colors.page.keyboard.type(variable);
		await colors.page.getByRole("button", { name: "Add to theme" }).click();
		await colors.page.waitForTimeout(300);
		const panelRow = colors.page.locator(".docs-Theme .docs-VarRow").first();
		expect(await panelRow.locator(".docs-VarRow-preview").count()).toBe(1);
		expect(await panelRow.locator(".docs-VarRow-name").innerText()).toBe(variable);
		expect(await panelRow.locator(".docs-UsedBy:not([hidden])").count()).toBe(1);
		await colors.page.close();

		// and so is a row on the variables page, inheritance included
		const variables = await open("/variables");
		await variables.page.locator("input").and(variables.page.getByLabel("Search variables")).fill(variable);
		await variables.page.waitForTimeout(400);
		const row = await rowNamed(variables.page, false);
		expect(await row.locator(".docs-VarRow-name").innerText()).toBe(variable);
		expect(await row.locator(".docs-VarRow-chain").innerText()).toContain("--spectrum-blue");
		expect(await row.locator(".docs-UsedBy:not([hidden])").count()).toBe(1);
		// no "Changed" badge here: each page opens in its own context, so the theme set above
		// belongs to that one
		expect(errors.concat(variables.errors)).toEqual([]);
		await variables.page.close();
	});

	test("a swatch paints the color it stands for", async () => {
		// a swatch is an empty box with its color on an inner span, so it is only right when
		// that span both fills the box and carries the color. A deleted CSS rule once left
		// every swatch on the site blank, with nothing failing anywhere.
		// simba's Swatch paints its color on its fill's ::before, so that is where to look there
		const painted = async (page: Page, selector: string, pseudo: string | null = null) =>
			page
				.locator(selector)
				.first()
				.evaluate((el, pseudo) => {
					const box = el.getBoundingClientRect();
					return {
						width: Math.round(box.width),
						height: Math.round(box.height),
						color: getComputedStyle(el, pseudo).backgroundColor,
					};
				}, pseudo);

		const { page, errors } = await open("/colors");
		await page.waitForSelector(".docs-Swatch");
		// the studio's swatches are simba's Swatch, which paints its color on its fill
		const picker = await painted(page, ".docs-Swatch .spectrum-Swatch-fill", "::before");
		expect(picker.width).toBeGreaterThan(8);
		expect(picker.height).toBeGreaterThan(8);
		expect(picker.color).toBe("rgb(59, 99, 251)"); // the studio's starting color

		// and the swatch beside a nearby token carries that token's color, not nothing
		const token = await painted(page, ".docs-Studio-token .docs-Swatch > span");
		expect(token.width).toBeGreaterThan(8);
		expect(token.color).not.toBe("rgba(0, 0, 0, 0)");
		await page.close();

		// the same holds for the row swatches on the variables page
		const vars = await open("/variables");
		await vars.page.locator("input").and(vars.page.getByLabel("Search variables")).fill("--spectrum-blue-900");
		await vars.page.waitForTimeout(400);
		const row = await painted(vars.page, ".docs-VarRow-swatch > span");
		expect(row.width).toBeGreaterThan(8);
		expect(row.height).toBeGreaterThan(8);
		expect(row.color).not.toBe("rgba(0, 0, 0, 0)");
		expect(errors.concat(vars.errors)).toEqual([]);
		await vars.page.close();
	});

	test("the palette keeps the colors put in it, and hands them back", async () => {
		const { page, errors } = await open("/colors");
		await page.waitForSelector(".docs-Swatch");
		const swatches = () => page.locator(".docs-Studio-paletteList .docs-Swatch").count();
		expect(await swatches()).toBe(0);

		await page.getByRole("button", { name: "Add to palette" }).click();
		await page.waitForTimeout(300);
		expect(await swatches()).toBe(1);
		expect(await page.evaluate(() => localStorage.getItem("simba:palette"))).toContain("#3b63fb");

		// it survives a reload, which is the point of saving it
		await page.reload();
		await settle(page);
		await page.waitForSelector(".docs-Studio-paletteList");
		expect(await swatches()).toBe(1);
		// and it is a visible color, not an empty box
		const saved = await page
			.locator(".docs-Studio-paletteList .docs-Swatch .spectrum-Swatch-fill")
			.first()
			.evaluate((el) => {
				const box = el.getBoundingClientRect();
				// simba's Swatch paints its color on its fill's ::before
				return { size: Math.round(box.width), color: getComputedStyle(el, "::before").backgroundColor };
			});
		expect(saved.size).toBeGreaterThan(8);
		expect(saved.color).toBe("rgb(59, 99, 251)");

		// clicking a saved color takes the picker back to it
		await page.locator(".docs-Studio-paletteList .docs-Swatch").first().click();
		await page.waitForTimeout(200);
		expect(await page.locator(".docs-Studio-text input").inputValue()).toContain("3b63fb");

		// and removing it empties the list again
		await page.locator(".docs-Studio-paletteRemove button").first().click();
		await page.waitForTimeout(300);
		expect(await swatches()).toBe(0);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("every badge variant's label can be read on its background", async () => {
		// Spectrum pairs white text with its light backgrounds in some variants and black in
		// others; getting that pairing wrong is invisible until someone can't read it. The
		// badges are drawn straight from the CSS, so this tests the component's own styles.
		const { page, errors } = await open("/components/badge");
		const variants = [
			"accent",
			"informative",
			"neutral",
			"positive",
			"notice",
			"negative",
			"gray",
			"red",
			"orange",
			"yellow",
			"chartreuse",
			"celery",
			"green",
			"seafoam",
			"cyan",
			"blue",
			"indigo",
			"purple",
			"fuchsia",
			"magenta",
		];
		for (const scheme of ["light", "dark"]) {
			const failures = await page.evaluate(
				({ variants, scheme }) => {
					const host = document.createElement("div");
					host.className = `spectrum spectrum--${scheme} spectrum--medium`;
					host.innerHTML = variants
						.map(
							(v) =>
								`<span class="spectrum-Badge spectrum-Badge--sizeM spectrum-Badge--${v}" data-v="${v}"><span class="spectrum-Badge-label">Label</span></span>`,
						)
						.join("");
					document.body.append(host);
					const rgb = (value: string) =>
						value
							.match(/\d+(\.\d+)?/g)
							?.slice(0, 3)
							.map(Number) ?? null;
					const luminance = ([r, g, b]: number[]) => {
						const channel = (v: number) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
						return 0.2126 * channel(r!) + 0.7152 * channel(g!) + 0.0722 * channel(b!);
					};
					const bad: string[] = [];
					for (const badge of Array.from(host.children) as HTMLElement[]) {
						const label = badge.firstElementChild as HTMLElement;
						const back = rgb(getComputedStyle(badge).backgroundColor);
						const front = rgb(getComputedStyle(label).color);
						if (!back || !front) continue;
						const [hi, lo] = [luminance(back), luminance(front)].sort((a, b) => b - a);
						const ratio = (hi! + 0.05) / (lo! + 0.05);
						if (ratio < 4.5) bad.push(`${badge.dataset.v} ${ratio.toFixed(1)}:1`);
					}
					host.remove();
					return bad;
				},
				{ variants, scheme },
			);
			expect(`${scheme}: ${failures.join(", ")}`).toBe(`${scheme}: `);
		}
		expect(errors).toEqual([]);
		await page.close();
	});

	test("initials can be read on the color drawn behind them", async () => {
		// the color is picked from the person's name, so every one of them has to work
		const { page, errors } = await open("/components/avatar");
		await page.waitForSelector(".spectrum-Avatar");
		const colors = ["red", "orange", "yellow", "green", "seafoam", "cyan", "blue", "indigo", "purple", "magenta"];
		for (const scheme of ["light", "dark"]) {
			const failures = await page.evaluate(
				({ colors, scheme }) => {
					const host = document.createElement("div");
					host.className = `spectrum spectrum--${scheme} spectrum--medium`;
					// the same two variables avatar.imba sets on the element
					host.innerHTML = colors
						.map(
							(c) =>
								`<span class="spectrum-Avatar spectrum-Avatar spectrum-Avatar--size300"><span class="spectrum-Avatar-image spectrum-Avatar-initials" data-c="${c}" style="--mod-avatar-initials-background-color-light: var(--spectrum-${c}-900); --mod-avatar-initials-background-color-dark: var(--spectrum-${c}-800)">AL</span></span>`,
						)
						.join("");
					document.body.append(host);
					const rgb = (value: string) =>
						value
							.match(/\d+(\.\d+)?/g)
							?.slice(0, 3)
							.map(Number) ?? null;
					const luminance = ([r, g, b]: number[]) => {
						const channel = (v: number) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
						return 0.2126 * channel(r!) + 0.7152 * channel(g!) + 0.0722 * channel(b!);
					};
					const bad: string[] = [];
					for (const el of Array.from(host.querySelectorAll("[data-c]")) as HTMLElement[]) {
						const style = getComputedStyle(el);
						const back = rgb(style.backgroundColor);
						const front = rgb(style.color);
						if (!back || !front) continue;
						const [hi, lo] = [luminance(back), luminance(front)].sort((a, b) => b - a);
						const ratio = (hi! + 0.05) / (lo! + 0.05);
						if (ratio < 4.5) bad.push(`${el.dataset.c} ${ratio.toFixed(1)}:1`);
					}
					host.remove();
					return bad;
				},
				{ colors, scheme },
			);
			expect(`${scheme}: ${failures.join(", ")}`).toBe(`${scheme}: `);
		}
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a button shrinks while it is held, and springs back", async () => {
		const { page, errors } = await open("/components/button");
		// the stage, not the page's own toolbar buttons
		const button = page.locator(".docs-Stage-canvas .spectrum-Button").first();
		const scale = () =>
			button.evaluate((el) => {
				const t = getComputedStyle(el).transform;
				return t === "none" ? 1 : Number(new DOMMatrixReadOnly(t).a.toFixed(3));
			});
		expect(await scale()).toBe(1);

		const box = (await button.boundingBox())!;
		await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
		await page.mouse.down();
		await page.waitForTimeout(150); // the press transition is 80ms
		const held = await scale();
		await page.mouse.up();
		await page.waitForTimeout(250); // and 160ms back
		expect(held).toBeLessThan(1);
		expect(held).toBeGreaterThan(0.9); // small: a button, not a trampoline
		expect(await scale()).toBe(1);

		// the same on an action button, which is a different component
		await page.goto(`${base}/components/action-button`);
		await settle(page);
		const action = page.locator(".docs-Stage-canvas .spectrum-ActionButton").first();
		const actionBox = (await action.boundingBox())!;
		await page.mouse.move(actionBox.x + actionBox.width / 2, actionBox.y + actionBox.height / 2);
		await page.mouse.down();
		await page.waitForTimeout(150);
		const actionHeld = await action.evaluate((el) =>
			Number(new DOMMatrixReadOnly(getComputedStyle(el).transform).a.toFixed(3)),
		);
		await page.mouse.up();
		expect(actionHeld).toBeLessThan(1);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a button that cannot be pressed does not move, and neither does one for someone who asked for less motion", async () => {
		const { page, errors } = await open("/components/button?disabled=true");
		const disabled = page.locator(".docs-Stage-canvas .spectrum-Button").first();
		const box = (await disabled.boundingBox())!;
		await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
		await page.mouse.down();
		await page.waitForTimeout(150);
		expect(await disabled.evaluate((el) => getComputedStyle(el).transform)).toBe("none");
		await page.mouse.up();
		await page.close();

		const reduced = await browser.newPage({ reducedMotion: "reduce" });
		await reduced.goto(`${base}/components/button`);
		await settle(reduced);
		const button = reduced.locator(".docs-Stage-canvas .spectrum-Button").first();
		const b2 = (await button.boundingBox())!;
		await reduced.mouse.move(b2.x + b2.width / 2, b2.y + b2.height / 2);
		await reduced.mouse.down();
		await reduced.waitForTimeout(150);
		expect(await button.evaluate((el) => getComputedStyle(el).transform)).toBe("none");
		await reduced.mouse.up();
		expect(errors).toEqual([]);
		await reduced.close();
	});

	test("the arrow keys walk an action group's buttons, and wrap around", () => {
		// a toolbar is one set of controls, so the arrows move inside it; Tab still reaches every
		// button, which is why the group never takes a button out of the tab order
		return open("/components/action-group").then(async ({ page, errors }) => {
			await page.waitForSelector(".docs-Stage-canvas .spectrum-ActionGroup");
			const group = page.locator(".docs-Stage-canvas .spectrum-ActionGroup");
			const focused = () => page.evaluate(() => document.activeElement?.getAttribute("aria-label") ?? "");
			expect(await group.getAttribute("role")).toBe("toolbar");
			expect(await group.getAttribute("aria-orientation")).toBe("horizontal");

			await group.locator(".spectrum-ActionButton").first().focus();
			const first = await focused();
			await page.keyboard.press("ArrowRight");
			const second = await focused();
			expect(second).not.toBe(first);

			await page.keyboard.press("End");
			const last = await focused();
			await page.keyboard.press("ArrowRight"); // past the end: back to the start
			expect(await focused()).toBe(first);
			await page.keyboard.press("ArrowLeft");
			expect(await focused()).toBe(last);
			await page.keyboard.press("Home");
			expect(await focused()).toBe(first);
			expect(errors).toEqual([]);
			await page.close();
		});
	});

	test("a compact action group rounds the ends of the row and nothing between", () => {
		// the buttons are each wrapped in their own element, so Spectrum's :first-child and +
		// rules land on the wrapper and the button takes its shape from it
		return open("/components/action-group").then(async ({ page, errors }) => {
			await pickPreset(page, "Compact");
			await page.waitForTimeout(250);
			const radii = await page.locator(".docs-Stage-canvas .spectrum-ActionGroup").evaluate((el) =>
				[...el.querySelectorAll(".spectrum-ActionButton")].map((button) => {
					const style = getComputedStyle(button);
					return `${style.borderStartStartRadius}/${style.borderStartEndRadius}`;
				}),
			);
			expect(radii.length).toBe(3);
			expect(radii[0]!.endsWith("/0px")).toBe(true); // rounded at the start only
			expect(radii[1]).toBe("0px/0px"); // square in the middle
			expect(radii[2]!.startsWith("0px/")).toBe(true); // rounded at the end only
			expect(radii[2]).not.toBe("0px/0px");
			expect(errors).toEqual([]);
			await page.close();
		});
	});

	test("a breadcrumb trail is a named list, and the last crumb is the page you are on", () => {
		// the crumbs are children, so each one is its own custom element rather than an <li>:
		// the list roles carry the semantics a <ul> would have given, and Spectrum hides the
		// final separator with :last-of-type, which only sees real siblings
		return open("/components/breadcrumbs").then(async ({ page, errors }) => {
			await page.waitForSelector(".docs-Stage-canvas .spectrum-Breadcrumbs");
			const trail = await page.locator(".docs-Stage-canvas .spectrum-Breadcrumbs").evaluate((el) => {
				// the crumbs; not the folded-crumbs menu, which is in the list but hidden until a
				// trail with `overflow` runs out of room
				const items = ([...el.children] as HTMLElement[]).filter((item) => !item.hidden);
				return {
					role: el.getAttribute("role"),
					named: el.closest("nav")?.hasAttribute("aria-label") ?? false,
					roles: items.map((item) => item.getAttribute("role")),
					separators: items.map(
						(item) => getComputedStyle(item.querySelector(".spectrum-Breadcrumbs-itemSeparator")!).display,
					),
					links: items.map((item) => item.querySelector("a") !== null),
					current: items.at(-1)?.querySelector("[aria-current=page]") !== null,
				};
			});
			expect(trail.role).toBe("list");
			expect(trail.named).toBe(true);
			expect(new Set(trail.roles)).toEqual(new Set(["listitem"]));
			expect(trail.separators.at(-1)).toBe("none"); // nothing after the last crumb
			expect(trail.separators.slice(0, -1).every((display) => display !== "none")).toBe(true);
			expect(trail.links.at(-1)).toBe(false); // the page you are on is not a link to itself
			expect(trail.current).toBe(true);
			expect(errors).toEqual([]);
			await page.close();
		});
	});

	test("a closed action bar is out of everyone's way, and the close button closes it", () => {
		return open("/components/action-bar").then(async ({ page, errors }) => {
			await page.waitForSelector(".docs-Stage-canvas .spectrum-ActionBar");
			const bar = page.locator(".docs-Stage-canvas .spectrum-ActionBar");
			const popover = page.locator(".docs-Stage-canvas .spectrum-ActionBar-popover");
			expect(await popover.getAttribute("role")).toBe("group");
			expect(await popover.getAttribute("aria-label")).toBeTruthy();

			// the parts share the popover's row, with the actions pushed to the far end
			const places = await popover.evaluate((el) => {
				const at = (selector: string) => (el.querySelector(selector) as HTMLElement).getBoundingClientRect();
				return {
					close: at(".spectrum-CloseButton").x,
					count: at(".spectrum-FieldLabel").x,
					group: at(".spectrum-ActionGroup").x,
				};
			});
			expect(places.close).toBeLessThan(places.count);
			expect(places.count).toBeLessThan(places.group);

			await page.locator(".docs-Stage-canvas .spectrum-CloseButton").click();
			await page.waitForTimeout(400);
			expect((await bar.boundingBox())?.height).toBe(0);
			expect(await bar.evaluate((el) => el.hasAttribute("inert"))).toBe(true);

			// the bar closed itself, so the control that opens it has to follow — otherwise the
			// options form says open while the stage shows nothing, and the URL is wrong too
			await page.getByRole("tab", { name: /option/i }).click();
			await page.waitForTimeout(200);
			expect(await page.locator(".docs-PropsForm").getByRole("checkbox", { name: /^open/ }).isChecked()).toBe(false);
			expect(new URL(page.url()).searchParams.get("open")).toBe("false");

			// and the control opens it again
			await page.locator(".docs-PropsForm").getByRole("checkbox", { name: /^open/ }).check({ force: true });
			await page.waitForTimeout(400);
			expect((await bar.boundingBox())?.height).toBeGreaterThan(0);
			expect(errors).toEqual([]);
			await page.close();
		});
	});

	test("an action button is the same button inside a group as outside one", () => {
		// the group lays the buttons out; it must not size them. A rule that handed the button
		// the wrapper's height squashed a medium button from 32px to 24px, which left its 20px
		// icon looking far too big for it.
		return open("/components/action-button").then(async ({ page, errors }) => {
			await page.waitForSelector(".docs-Stage-canvas .spectrum-ActionButton");
			const alone = (await page.locator(".docs-Stage-canvas .spectrum-ActionButton").boundingBox())!.height;

			await page.goto(`${base}/components/action-group`);
			await page.waitForSelector(".docs-Stage-canvas .spectrum-ActionGroup .spectrum-ActionButton");
			const inGroup = await page
				.locator(".docs-Stage-canvas .spectrum-ActionGroup")
				.evaluate((el) =>
					[...el.querySelectorAll(".spectrum-ActionButton")].map((n) => n.getBoundingClientRect().height),
				);
			expect(inGroup.length).toBe(3);
			for (const height of inGroup) expect(height).toBe(alone);

			// and in a bar, which holds a group of its own
			await page.goto(`${base}/components/action-bar`);
			await page.waitForSelector(".docs-Stage-canvas .spectrum-ActionBar .spectrum-ActionButton");
			const inBar = (
				await page.locator(".docs-Stage-canvas .spectrum-ActionBar .spectrum-ActionButton").first().boundingBox()
			)?.height;
			expect(inBar).toBe(alone);
			// the close button is one of the row, not a smaller thing beside it
			const close = (await page.locator(".docs-Stage-canvas .spectrum-CloseButton").boundingBox())!.height;
			expect(close).toBe(alone);
			expect(errors).toEqual([]);
			await page.close();
		});
	});

	test("a --mod-* hook set on an ancestor still reaches the component", () => {
		// nothing declares the hooks, so each read falls through to its token until something
		// above the component sets one. Declaring them in the styles files would shadow exactly
		// this, which is why those files list the hooks instead of declaring them.
		return open("/components/avatar").then(async ({ page, errors }) => {
			await pickPreset(page, "Online");
			await page.waitForSelector(".docs-Stage-canvas .spectrum-Avatar-status");
			const duration = () =>
				page
					.locator(".docs-Stage-canvas .spectrum-Avatar-status")
					.evaluate((el) => getComputedStyle(el).transitionDuration.split(",")[0]!.trim());
			expect(await duration()).toBe("0.13s"); // --spectrum-animation-duration-100

			await page.locator(".docs-Stage-canvas").evaluate((el) => {
				(el as HTMLElement).style.setProperty("--mod-avatar-animation-duration", "400ms");
			});
			expect(await duration()).toBe("0.4s");

			await page.locator(".docs-Stage-canvas").evaluate((el) => {
				(el as HTMLElement).style.removeProperty("--mod-avatar-animation-duration");
				(el as HTMLElement).style.setProperty("--mod-animation-duration-100", "500ms");
			});
			// the global hook behind it answers too, for everything that reads that token
			expect(await duration()).toBe("0.5s");
			expect(errors).toEqual([]);
			await page.close();
		});
	});

	test("every filled action button variant keeps its label readable", async () => {
		// Spectrum resolves an action button's content color from the mod variables but its
		// background from the -default ones, so a variant that sets only the latter ends up
		// with grey text on a saturated fill
		const { page, errors } = await open("/components/action-button");
		await page.waitForSelector(".spectrum-ActionButton");
		const variants = ["accent", "primary", "secondary", "success", "danger", "warning", "info", "light", "dark"];
		for (const scheme of ["light", "dark"]) {
			const failures = await page.evaluate(
				({ variants, scheme }) => {
					const host = document.createElement("div");
					host.className = `spectrum spectrum--${scheme} spectrum--medium spectrum-ActionButton-host`;
					host.innerHTML = variants
						.map(
							(v) =>
								`<button class="spectrum-ActionButton spectrum-ActionButton--sizeM spectrum-ActionButton--${v}" data-v="${v}"><span class="spectrum-ActionButton-label">Label</span></button>`,
						)
						.join("");
					document.body.append(host);
					const rgb = (value: string) =>
						value
							.match(/\d+(\.\d+)?/g)
							?.slice(0, 3)
							.map(Number) ?? null;
					const luminance = ([r, g, b]: number[]) => {
						const channel = (v: number) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
						return 0.2126 * channel(r!) + 0.7152 * channel(g!) + 0.0722 * channel(b!);
					};
					const bad: string[] = [];
					for (const button of Array.from(host.children) as HTMLElement[]) {
						const label = button.firstElementChild as HTMLElement;
						const back = rgb(getComputedStyle(button).backgroundColor);
						const front = rgb(getComputedStyle(label).color);
						if (!back || !front) continue;
						const [hi, lo] = [luminance(back), luminance(front)].sort((a, b) => b - a);
						const ratio = (hi! + 0.05) / (lo! + 0.05);
						if (ratio < 4.5) bad.push(`${button.dataset.v} ${ratio.toFixed(1)}:1`);
					}
					host.remove();
					return bad;
				},
				{ variants, scheme },
			);
			expect(`${scheme}: ${failures.join(", ")}`).toBe(`${scheme}: `);
		}
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a failed button shakes once, and only while the news is on it", async () => {
		// the shake is a second channel for what the color, the icon and the live region
		// already say, so it has to run when they change and stop when they do
		const { page, errors } = await open("/components/action-button");
		await pickPreset(page, "Saving, with an error");
		await page.waitForTimeout(300);
		const button = page.locator(".docs-Stage-canvas .spectrum-ActionButton");
		const animation = () => button.evaluate((el) => getComputedStyle(el).animationName);
		expect(await animation()).toBe("none");

		await button.click();
		await page.waitForTimeout(1900); // the demo save fails after 1.5s
		expect(await animation()).toBe("spectrum-shake");
		expect(await button.innerText()).toContain("Failed");
		// it is a one-off, not a loop
		expect(await button.evaluate((el) => getComputedStyle(el).animationIterationCount)).toBe("1");

		// when the error clears, the button is still again
		await page.waitForTimeout(3200); // errorDuration is 3000
		expect(await animation()).toBe("none");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("an action button runs the same click → pending → saved flow as a button", async () => {
		const { page, errors } = await open("/components/action-button");
		await pickPreset(page, "Saving");
		await page.waitForTimeout(300);
		const button = page.locator(".docs-Stage-canvas .spectrum-ActionButton");
		expect(await page.locator(".docs-Stage-canvas .spectrum-ProgressCircle").count()).toBe(0);

		await button.click();
		await page.waitForTimeout(300);
		expect(await page.locator(".docs-Stage-canvas .spectrum-ProgressCircle").count()).toBe(1);
		expect(await button.getAttribute("aria-busy")).toBe("true");

		await page.waitForTimeout(1500);
		expect(await button.innerText()).toContain("Saved");
		expect(await button.getAttribute("class")).toContain("spectrum-ActionButton--success");
		// the outcome is spoken, since a reader hears nothing when text changes under it
		// the stage's button: the Options tab's help buttons are action buttons too
		expect(await page.locator(".docs-Stage-canvas .spectrum-ActionButton-status").innerText()).toContain("Saved");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a Button with an internal href navigates without reloading", async () => {
		const { page, errors } = await open("/components/button?href=/get-started");
		await page.evaluate(() => {
			(window as any).__sameDocument = true;
		});
		await page.locator(".spectrum-Button-host a.spectrum-Button").first().click();
		await page.waitForURL(`${base}/get-started`);
		expect(await page.evaluate(() => (window as any).__sameDocument)).toBe(true);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the home page's cards are Cards with an href: one link each, named by the title", async () => {
		const GUIDE_COUNT = GUIDES.length;
		const { page, errors } = await open("/");
		const cards = page.locator(".docs-Card");
		const count = await cards.count();
		expect(count).toBeGreaterThan(100);
		// one link per card, named by its title alone, and the titles are the page's outline
		expect(await page.locator(".docs-Card a.spectrum-Card-link").count()).toBe(count);
		expect(await page.locator(".docs-Card h2.spectrum-Card-title").count()).toBe(GUIDE_COUNT);
		const link = cards.nth(GUIDE_COUNT).locator("a");
		expect(await link.innerText()).toBe(await cards.nth(GUIDE_COUNT).locator("h3").innerText());
		// the focus ring is on the card, which is what a person sees as the link
		await link.focus();
		await page.keyboard.press("Shift+Tab");
		await page.keyboard.press("Tab");
		expect(await cards.nth(GUIDE_COUNT).locator(".spectrum-Card").getAttribute("class")).toContain("is-linkFocused");
		// a click anywhere on the card, not only on its title, goes there in the same document
		await page.evaluate(() => {
			(window as any).__sameDocument = true;
		});
		const card = cards.nth(GUIDE_COUNT);
		await card.scrollIntoViewIfNeeded();
		const box = await card.boundingBox();
		if (!box) throw new Error("no card box");
		await page.mouse.click(box.x + box.width - 8, box.y + box.height - 8);
		await page.waitForFunction(() => location.pathname.startsWith("/components/"));
		expect(await page.evaluate(() => (window as any).__sameDocument)).toBe(true);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a line height set to a variable keeps its font field in the Mods panel", async () => {
		// a variable reference counts as a color for a color hook (the field keeps it as written),
		// and that rule used to catch a line height set to one too
		const mod = encodeURIComponent("--mod-card-body-line-height");
		const { page, errors } = await open(
			`/components/card?${mod}=${encodeURIComponent("var(--spectrum-line-height-100)")}`,
		);
		await page.getByRole("tab", { name: "Mods" }).click();
		await page.getByPlaceholder("Filter, e.g. radius").fill("body-line-height");
		const row = page.locator("tr").filter({ hasText: "--mod-card-body-line-height" }).first();
		await row.waitFor();
		expect(await row.locator(".spectrum-FontField-host").count()).toBe(1);
		expect(await row.locator(".spectrum-ColorField-host").count()).toBe(0);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("icons from Lucide, Tabler and Phosphor draw as lines and shapes, and a spinner moves", async () => {
		const { page, errors } = await open("/components/icon?name=lucide%3Arocket&size=XL&label=Rocket");
		const svg = page.locator(".docs-Stage-canvas .spectrum-Icon svg");
		await svg.locator("path").first().waitFor();
		// Lucide's paint is on its <svg>, kept on a group: outlined, not filled
		expect(
			await svg.evaluate((el) => {
				const s = getComputedStyle(el.querySelector("path")!);
				return [s.fill, s.stroke !== "none"];
			}),
		).toEqual(["none", true]);
		for (const name of ["tabler:heart-filled", "phosphor:rocket-duotone"]) {
			await page.goto(`${base}/components/icon?name=${encodeURIComponent(name)}&size=XL&label=Rocket`);
			// Tabler's first path is an empty frame, drawn as nothing: attached, not visible
			await page.locator(".docs-Stage-canvas .spectrum-Icon svg path").first().waitFor({ state: "attached" });
		}
		// a spinner in Loading, the progress circle's size, animated by SMIL inside the SVG
		await page.goto(`${base}/components/loading?spinner=ring-resize&size=L`);
		const spinner = page.locator(".docs-Stage-canvas .spectrum-Loading-spinner svg");
		await spinner.locator("animate").first().waitFor({ state: "attached" });
		expect(await spinner.evaluate((el) => Math.round(el.getBoundingClientRect().width))).toBe(64);
		expect(await spinner.evaluate((el) => (el as SVGSVGElement).animationsPaused())).toBe(false);
		expect(errors).toEqual([]);
		await page.close();

		// asked for less motion, the spinner stands still
		const still = await browser.newContext({ reducedMotion: "reduce" });
		const quiet = await still.newPage();
		await quiet.goto(`${base}/components/loading?spinner=ring-resize`);
		const paused = quiet.locator(".docs-Stage-canvas .spectrum-Loading-spinner svg");
		await paused.locator("animate").first().waitFor({ state: "attached" });
		await quiet.waitForFunction(() =>
			(document.querySelector(".docs-Stage-canvas .spectrum-Loading-spinner svg") as SVGSVGElement)?.animationsPaused(),
		);
		await still.close();
	});

	test("a narrow trail folds its middle crumbs into a menu after the first, and the menu follows them", async () => {
		const { page, errors } = await open("/components/breadcrumbs?overflow=true");
		const trail = page.locator(".docs-Stage-canvas [role=list]");
		await trail.locator(".spectrum-Breadcrumbs-more").waitFor();
		// in the page's own order: Home, the menu, then what still fits; the page you are on stays
		const shown = await trail.evaluate((el) =>
			[...el.children]
				.filter((c) => getComputedStyle(c).display !== "none")
				.map((c) => (c.classList.contains("spectrum-Breadcrumbs-more") ? "…" : c.textContent?.trim())),
		);
		expect(shown[0]).toBe("Home");
		expect(shown[1]).toBe("…");
		expect(shown.at(-1)).toBe("Q3");
		await trail.locator(".spectrum-Breadcrumbs-more button").click();
		const row = page.getByRole("menuitem", { name: "Reports" });
		await row.waitFor();
		await row.click();
		await page.waitForFunction(() => location.hash === "#crumb-1");
		// a trail without `overflow` has no menu
		await page.goto(`${base}/components/breadcrumbs`);
		await settle(page);
		expect(await trail.locator(".spectrum-Breadcrumbs-more").evaluate((el) => (el as HTMLElement).hidden)).toBe(true);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a flag keeps its own colors and shape, and says the country's name", async () => {
		const { page, errors } = await open("/components/flag?country=jp&size=XL");
		const flag = page.locator(".docs-Stage-canvas .spectrum-Flag");
		await flag.locator("svg path, svg circle").first().waitFor({ state: "attached" });
		expect(await flag.getAttribute("role")).toBe("img");
		expect(await flag.getAttribute("aria-label")).toBe("Japan");
		// its own colors survive: Japan's red disc, not the text's color
		const fills = await flag.locator("svg [fill]").evaluateAll((els) => els.map((el) => el.getAttribute("fill")));
		expect(fills.some((f) => /^#bc002d$/i.test(f ?? ""))).toBe(true);
		const box = await flag.boundingBox();
		expect(Math.round(((box?.width ?? 0) / (box?.height ?? 1)) * 3)).toBe(4); // 4:3
		// a drawing that draws a shape again from its own defs: its ids are made its own, so two
		// flags on one page that both name an id `a` keep their own
		await page.goto(`${base}/components/flag?country=al&square=true&size=XL`);
		await flag.locator("svg use").first().waitFor({ state: "attached" });
		const ids = await flag.locator("svg [id]").evaluateAll((els) => els.map((el) => el.id));
		expect(ids.every((id) => id.startsWith("flags-square-al-"))).toBe(true);
		const square = await flag.boundingBox();
		expect(Math.round(square?.width ?? 0)).toBe(Math.round(square?.height ?? 0));
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the icon field's library menu reaches the other icon sets, and follows a name from one", async () => {
		const { page, errors } = await open("/components/icon");
		const library = page.locator(".docs-IconPicker-library button").first();
		expect(await library.innerText()).toBe("Spectrum workflow");
		await library.click();
		await page.locator(".spectrum-Menu-item:visible", { hasText: "Lucide" }).first().click();
		const field = page.locator(".docs-IconPicker-field input").first();
		// once the page has drawn the choice (on the next frame, later under load)
		await page.waitForFunction(
			() => document.querySelector(".docs-IconPicker-field input")?.getAttribute("placeholder") === "Search Lucide",
			undefined,
			{ timeout: 5000 },
		);
		await field.click();
		await field.fill("rocket");
		// each row draws its icon before its name
		await page.locator(".spectrum-ComboBox-popup [role=option] .spectrum-Menu-itemIcon svg").first().waitFor({
			state: "attached",
		});
		await field.press("ArrowDown");
		await field.press("Enter");
		// the name goes on with its pack, and the stage draws it
		await page.waitForFunction(() => new URLSearchParams(location.search).get("name") === "lucide:rocket");
		await page.locator(".docs-Stage-canvas .spectrum-Icon svg path").first().waitFor({ state: "attached" });
		// a name from another set opens the menu on that set
		await page.goto(`${base}/components/icon?name=${encodeURIComponent("phosphor:rocket-bold")}`);
		await settle(page);
		await page.waitForFunction(
			() =>
				(document.querySelector(".docs-IconPicker-library button") as HTMLElement | null)?.innerText.trim() ===
				"Phosphor",
			undefined,
			{ timeout: 5000 },
		);
		expect(await field.inputValue()).toBe("rocket-bold");
		// Spectrum's UI icons are a library of the menu too, written `ui:`; there is no iconSet field
		await page.goto(`${base}/components/icon?name=${encodeURIComponent("ui:ChevronDown100")}`);
		await settle(page);
		await page.waitForFunction(
			() =>
				(document.querySelector(".docs-IconPicker-library button") as HTMLElement | null)?.innerText.trim() ===
				"Spectrum UI",
			undefined,
			{ timeout: 5000 },
		);
		expect(await page.locator(".docs-Stage-canvas .spectrum-UIIcon svg path").count()).toBeGreaterThan(0);
		expect(await page.getByText("iconSet", { exact: true }).count()).toBe(0);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the code editor highlights Imba (the grammar from the imba package)", async () => {
		const { page, errors } = await open("/components/button?icon=Edit");
		await page.getByRole("tab", { name: "Code" }).click();
		// keywords, tags, strings and plain text each get a color class (mtk<n>); Monaco
		// tokenizes after it renders, so wait for at least 3 of them
		const colors = await page.waitForFunction(
			() => {
				const spans = document.querySelectorAll(".monaco-editor .view-lines span[class*='mtk']");
				const found = new Set([...spans].flatMap((s) => s.className.match(/mtk\d+/g) ?? []));
				return found.size >= 3 && found.size;
			},
			undefined,
			{ timeout: 15000 },
		);
		expect(await colors.jsonValue()).toBeGreaterThanOrEqual(3);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("switching tabs while the editor loads leaves one editor", async () => {
		const context = await browser.newContext(); // cold: Monaco not loaded yet
		const page = await context.newPage();
		await page.goto(`${base}/components/button`);
		await settle(page);
		const code = page.getByRole("tab", { name: "Code" });
		await code.click();
		await page.getByRole("tab", { name: "Options" }).click();
		await code.click();
		await page.locator(".monaco-editor").first().waitFor({ timeout: 15000 });
		await page.waitForTimeout(1000);
		expect(await page.locator(".monaco-editor").count()).toBe(1);
		await context.close();
	});

	test("each page has its own title", async () => {
		const { page } = await open("/components/button");
		expect(await page.title()).toBe("Button · simba");
		await page.getByRole("link", { name: "Color studio" }).click();
		await page.waitForURL(`${base}/colors`);
		await page.waitForFunction(() => document.title.startsWith("Color studio"), undefined, { timeout: 3000 });
		await page.close();
	});

	test("a tag re-renders when its store changes from outside, and stops after unmount", async () => {
		const { page, errors } = await open("/get-started");
		const button = page.locator(".docs-CodeBlock .spectrum-Button-host").first();
		// `pending` isn't set by the CodeBlock, so only the store change can turn it on
		await button.evaluate((el: any) => el.store.set("pending", true));
		await page.locator(".docs-CodeBlock .spectrum-Button-host .is-pending").first().waitFor({ timeout: 3000 });
		const detached = await button.evaluate((el: any) => {
			(window as any).__detachedStore = el.store;
			return true;
		});
		expect(detached).toBe(true);
		await page.getByRole("link", { name: "Color studio" }).click();
		await page.waitForURL(`${base}/colors`);
		// the unmounted button's store no longer triggers renders (and nothing throws)
		await page.evaluate(() => (window as any).__detachedStore.set("pending", false));
		await page.waitForTimeout(300);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("built files have hashed names and are cached for good; the page is revalidated", async () => {
		const page = await fetch(`${base}/components/button`);
		expect(page.headers.get("cache-control")).toBe("no-cache");
		const html = await page.text();
		const js = /src="(\/assets\/app-\w+\.js)"/.exec(html)?.[1];
		const css = /href="(\/assets\/app-\w+\.css)"/.exec(html)?.[1];
		expect(js && css).toBeTruthy();
		for (const asset of [js!, css!]) {
			const res = await fetch(base + asset);
			expect(res.status).toBe(200);
			expect(res.headers.get("cache-control")).toBe("public, max-age=31536000, immutable");
		}
		expect((await fetch(`${base}/assets/app.js`)).status).toBe(404); // no unhashed copy left behind
	});

	test("the icon field suggests icons as you type and picks one with the keyboard", async () => {
		const { page, errors } = await open("/components/button");
		// simba's own ComboBox, named by the field's label
		const field = page.getByRole("combobox", { name: /^icon/ });
		await field.click();
		await field.fill("ad");
		const options = page.locator(".spectrum-ComboBox-popup [role=listbox]:visible").getByRole("option");
		await options.first().waitFor();
		expect(await options.first().innerText()).toContain("Add");
		expect(await field.getAttribute("aria-expanded")).toBe("true");
		await field.press("ArrowDown");
		await field.press("ArrowDown");
		// the row the keys are on is named by aria-activedescendant (Imba draws on the next frame)
		await page.waitForFunction(() => !!document.activeElement?.getAttribute("aria-activedescendant"), undefined, {
			timeout: 5000,
		});
		const activeId = (await field.getAttribute("aria-activedescendant"))!;
		const second = (await page.locator(`[id="${activeId}"]`).innerText()).trim();
		expect(second).not.toBe("");
		await field.press("Enter");
		await page.waitForFunction((name) => new URL(location.href).searchParams.get("icon") === name, second);
		await page.waitForFunction((name) => (document.activeElement as HTMLInputElement | null)?.value === name, second, {
			timeout: 5000,
		});
		expect(await field.getAttribute("aria-expanded")).toBe("false");
		// the preview's Button shows the picked icon, and so does the field
		const icon = page.locator(".docs-Stage-canvas .spectrum-Button .spectrum-Icon svg");
		await icon.waitFor({ timeout: 3000 });
		// the field shows the picked icon inside it, before the name
		expect(await page.locator(".docs-IconPicker-field .spectrum-ComboBox-icon svg").count()).toBe(1);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the country, dialing-code and currency pickers show each country's flag, in the rows and the field", async () => {
		const { page, errors } = await open("/components/data-picker?kind=dialing-codes&label=Code&value=GB");
		const stage = page.locator(".docs-Stage-canvas");
		// the chosen country's flag sits inside the field
		await stage.locator(".spectrum-ComboBox-icon svg").first().waitFor({ timeout: 5000 });
		const field = stage.getByRole("combobox", { name: "Code" });
		await field.click();
		await field.press("ArrowDown");
		const options = page.locator(".spectrum-ComboBox-popup [role=listbox]:visible").getByRole("option");
		await options.first().waitFor();
		// every row draws a flag before its name
		await options.first().locator(".spectrum-Icon svg").first().waitFor({ timeout: 5000 });
		// and `icons=false` turns them off
		await page.goto(`${base}/components/data-picker?kind=countries&label=Country&value=FR&icons=false`);
		await page.locator(".docs-Stage-canvas [role=combobox]").first().waitFor();
		expect(await page.locator(".docs-Stage-canvas .spectrum-ComboBox-icon").count()).toBe(0);
		// a currency shows its issuer's flag; the euro the EU's
		await page.goto(`${base}/components/data-picker?kind=currencies&label=Currency&value=EUR`);
		await page.locator(".docs-Stage-canvas .spectrum-ComboBox-icon svg").first().waitFor({ timeout: 5000 });
		// and money shared by several countries shows none
		await page.goto(`${base}/components/data-picker?kind=currencies&label=Currency&value=XOF`);
		await page.locator(".docs-Stage-canvas [role=combobox]").first().waitFor();
		expect(await page.locator(".docs-Stage-canvas .spectrum-ComboBox-icon").count()).toBe(0);
		// a language has no flag: one language is spoken in many countries
		await page.goto(`${base}/components/data-picker?kind=languages&label=Language&value=es`);
		await page.locator(".docs-Stage-canvas [role=combobox]").first().waitFor();
		expect(await page.locator(".docs-Stage-canvas .spectrum-ComboBox-icon").count()).toBe(0);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("two copies of one drawing don't share ids: a flag in the field and in its row", async () => {
		const { page, errors } = await open("/components/data-picker?kind=dialing-codes&label=Code&value=AF");
		const stage = page.locator(".docs-Stage-canvas");
		await stage.locator(".spectrum-ComboBox-icon svg [id]").first().waitFor({ state: "attached", timeout: 5000 });
		const field = stage.getByRole("combobox", { name: "Code" });
		await field.click();
		await field.fill("Afghanistan");
		const options = page.locator(".spectrum-ComboBox-popup [role=listbox]:visible").getByRole("option");
		await options.first().locator("svg [id]").first().waitFor({ state: "attached", timeout: 5000 });
		const repeated = await page.evaluate(() => {
			const seen = new Map<string, number>();
			for (const el of document.querySelectorAll("svg [id]")) seen.set(el.id, (seen.get(el.id) ?? 0) + 1);
			return [...seen].filter(([, n]) => n > 1).map(([id]) => id);
		});
		expect(repeated).toEqual([]);
		// a reference inside each copy still finds its own defs
		const broken = await page.evaluate(
			() =>
				[...document.querySelectorAll("svg [fill^='url(#'], svg [clip-path^='url(#']")].filter((el) => {
					const ref = (el.getAttribute("fill") || el.getAttribute("clip-path") || "").match(/url\(#([^)]+)\)/)?.[1];
					return ref && !el.closest("svg")?.querySelector(`[id="${ref}"]`);
				}).length,
		);
		expect(broken).toBe(0);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the color editor: a ring for the hue, recent colors, and the eyedropper where the browser has one", async () => {
		const { page, errors } = await open(
			"/components/color-editor?label=Brand+color&value=%23e8833a&variant=wheel&recent=true",
		);
		const editor = page.locator(".docs-Stage-canvas .spectrum-ColorEditor");
		await editor.waitFor();
		expect(await editor.getAttribute("role")).toBe("group");
		// the ring, with the square in its hole, centred on the ring
		const [ring, square] = await Promise.all([
			editor.locator(".spectrum-ColorWheel").boundingBox(),
			editor.locator(".spectrum-ColorWheel-inner").boundingBox(),
		]);
		expect(Math.abs(ring!.y + ring!.height / 2 - (square!.y + square!.height / 2))).toBeLessThan(1.5);
		// no recent colors yet: nothing to show
		expect(await editor.locator(".spectrum-ColorEditor-recent").count()).toBe(0);
		// turning the ring with the keyboard picks a color, which becomes the first recent one
		const hue = editor.getByRole("slider", { name: "Hue" });
		await hue.focus();
		await hue.press("ArrowRight");
		await hue.dispatchEvent("change");
		await editor.locator(".spectrum-ColorEditor-recent").waitFor({ timeout: 5000 });
		expect(await editor.locator(".spectrum-ColorEditor-recent .spectrum-Swatch").count()).toBeGreaterThan(0);
		// the eyedropper is drawn exactly when the browser can pick from the screen
		const has = await page.evaluate(
			() => typeof (window as unknown as { EyeDropper?: unknown }).EyeDropper === "function",
		);
		const dropper = editor.getByRole("button", { name: "Eyedropper" });
		expect(await dropper.count()).toBe(has ? 1 : 0);
		if (has) {
			// its tooltip says what it does, on focus, and is the button's description
			await dropper.focus();
			const tip = page.getByRole("tooltip");
			await tip.waitFor({ timeout: 3000 });
			expect(await tip.innerText()).toBe("Pick a color from anywhere on the screen");
			const described = (await dropper.getAttribute("aria-describedby")) ?? "";
			expect(described).toBe((await tip.getAttribute("id")) ?? "missing");
		}
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a coach mark with an anchor sits beside it in the top layer, and comes and goes with open", async () => {
		const { page, errors } = await open("/components/coach-mark?open=true&anchored=true&placement=end");
		const popup = page.locator(".docs-Stage-canvas .spectrum-CoachMark-popup");
		await page.waitForFunction(() => document.querySelector(".spectrum-CoachMark-popup")?.matches(":popover-open"));
		const [dot, card] = await Promise.all([page.locator("#docs-CoachMarkDemo-dot").boundingBox(), popup.boundingBox()]);
		// beside it, at its end, and level with its middle
		expect(card!.x).toBeGreaterThanOrEqual(dot!.x + dot!.width);
		expect(Math.abs(card!.y + card!.height / 2 - (dot!.y + dot!.height / 2))).toBeLessThan(card!.height / 2);
		// the demo's button takes it down
		await page.locator(".docs-CoachMarkDemo-controls").getByRole("button").click();
		await page.waitForFunction(() => !document.querySelector(".spectrum-CoachMark-popup")?.matches(":popover-open"));
		// without an anchor it is a card in the page, as before
		await page.goto(`${base}/components/coach-mark?open=true`);
		await page.locator(".docs-Stage-canvas .spectrum-CoachMark-popover.is-open").waitFor();
		expect(await page.locator(".docs-Stage-canvas .spectrum-CoachMark-popup").getAttribute("popover")).toBeNull();
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a crumb or an avatar into the app goes through the router; one elsewhere is left to the browser", async () => {
		const { page, errors } = await open("/components/avatar?name=Ada+Lovelace&href=%2Fcomponents%2Fbutton&size=L");
		const inside = page.locator(".docs-Stage-canvas a.spectrum-Avatar-link");
		expect(await inside.evaluate((a) => a.classList.contains("external"))).toBe(false);
		// followed without reloading: the page's own marker survives the trip
		await page.evaluate(() => {
			(window as unknown as { stayed: boolean }).stayed = true;
		});
		await inside.click();
		await page.waitForURL(/\/components\/button/);
		expect(await page.evaluate(() => (window as unknown as { stayed?: boolean }).stayed)).toBe(true);
		await page.goto(`${base}/components/avatar?name=Ada+Lovelace&href=https%3A%2F%2Fexample.com%2F&size=L`);
		const outside = page.locator(".docs-Stage-canvas a.spectrum-Avatar-link");
		expect(await outside.evaluate((a) => a.classList.contains("external"))).toBe(true);
		// the breadcrumbs' in-page links ("#crumb-0") are the browser's too
		await page.goto(`${base}/components/breadcrumbs`);
		const crumb = page.locator(".docs-Stage-canvas a.spectrum-Breadcrumbs-itemLink").first();
		expect(await crumb.evaluate((a) => a.classList.contains("external"))).toBe(true);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("an action group with overflow folds what doesn't fit into More, and the menu presses it", async () => {
		const { page, errors } = await open("/components/action-group?showLabels=true&overflow=true");
		const group = page.locator(".docs-Stage-canvas .spectrum-ActionGroup-host");
		const shown = () =>
			group.evaluate((el) =>
				[...el.querySelectorAll(".spectrum-ActionGroup-item")]
					.filter((b) => b.getClientRects().length > 0)
					.map((b) => (b as unknown as { store: { label: string } }).store.label),
			);
		// the demo is held to 200px: the first button stays, the other two fold
		await page.waitForFunction(() => !!document.querySelector(".spectrum-ActionGroup-more")?.getClientRects().length);
		expect(await shown()).toEqual(["Bold"]);
		// nothing sticks out of the row
		const [row, more] = await Promise.all([
			group.boundingBox(),
			group.locator(".spectrum-ActionGroup-more").boundingBox(),
		]);
		expect(more!.x + more!.width).toBeLessThanOrEqual(row!.x + row!.width + 1);
		const moreButton = group.getByRole("button", { name: "More" });
		await moreButton.click();
		const rows = page.getByRole("menuitemcheckbox");
		await rows.first().waitFor();
		expect(await rows.allInnerTexts()).toEqual(["Italic", "Underline"]);
		// picking a row presses the folded button: its own click arrives
		await page.evaluate(() => {
			const italic = [...document.querySelectorAll(".docs-Stage-canvas .spectrum-ActionGroup-item")].find(
				(b) => (b as unknown as { store: { label: string } }).store.label === "Italic",
			);
			italic?.querySelector("button")?.addEventListener("click", () => {
				(window as unknown as { pressed: string }).pressed = "Italic";
			});
		});
		await rows.first().click();
		await page.waitForFunction(() => (window as unknown as { pressed?: string }).pressed === "Italic");
		// wider again, everything comes back and the menu goes
		await page.goto(`${base}/components/action-group?showLabels=true`);
		await page.locator(".docs-Stage-canvas .spectrum-ActionGroup-item").first().waitFor();
		expect(await page.locator(".docs-Stage-canvas .spectrum-ActionGroup-more").count()).toBe(0);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("an icon-only button in an action group shows its label as a tooltip, once", async () => {
		const { page, errors } = await open("/components/action-group?iconOnly=true");
		const button = page.locator(".docs-Stage-canvas .spectrum-ActionButton").first();
		await button.hover();
		const tip = page.locator("[role=tooltip]:visible");
		await tip.first().waitFor({ timeout: 3000 });
		expect(await tip.count()).toBe(1);
		expect(await tip.first().innerText()).toBe((await button.getAttribute("aria-label")) ?? "missing");
		// the tooltip only repeats the name, so it isn't also the button's description
		expect(await button.getAttribute("aria-describedby")).toBeNull();
		// and `tooltips=false` leaves them off
		await page.goto(`${base}/components/action-group?iconOnly=true&tooltips=false`);
		await page.locator(".docs-Stage-canvas .spectrum-ActionButton").first().hover();
		await page.waitForTimeout(900);
		expect(await page.locator("[role=tooltip]:visible").count()).toBe(0);
		// a toolbar whose buttons the page already wraps in a Tooltip gets one tooltip, not two
		await page.goto(`${base}/components/toolbar`);
		await page.locator(".docs-Stage-canvas .spectrum-ActionButton").first().hover();
		await page.locator("[role=tooltip]:visible").first().waitFor({ timeout: 3000 });
		expect(await page.locator("[role=tooltip]:visible").count()).toBe(1);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the color field's picker takes the keyboard in and gives it back", async () => {
		const { page, errors } = await open("/components/color-field?label=Brand+color&value=%232680eb");
		const host = page.locator(".docs-Stage-canvas .spectrum-ColorField-host");
		const swatch = page.locator(".docs-Stage-canvas").getByRole("button", { name: /choose a color/i });
		const focused = () => page.evaluate(() => document.activeElement?.getAttribute("aria-label") ?? "");
		await swatch.focus();
		await page.keyboard.press("Enter");
		// opened from the swatch, the focus goes into the picker: the square's first input
		await page.waitForFunction(() => !!document.activeElement?.closest(".spectrum-ColorField-card"));
		expect(await focused()).toBe("Saturation");
		// Tab walks the picker's stops and stays inside it
		await page.keyboard.press("Tab");
		expect(await focused()).toBe("Brightness");
		await page.keyboard.press("Tab");
		expect(await focused()).toBe("Hue");
		expect(await host.evaluate((el) => el.classList.contains("is-open"))).toBe(true);
		// Shift-Tab back past the first puts the picker away and the focus on the swatch
		await page.keyboard.press("Shift+Tab");
		await page.keyboard.press("Shift+Tab");
		await page.keyboard.press("Shift+Tab");
		await page.waitForFunction(() => !document.querySelector(".docs-Stage-canvas .spectrum-ColorField-host.is-open"));
		expect(await focused()).toMatch(/choose a color/i);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the color field's picker is a color editor, and takes the field's variant", async () => {
		const { page, errors } = await open("/components/color-field?label=Brand+color&value=%232680eb&variant=wheel");
		await page
			.locator(".docs-Stage-canvas")
			.getByRole("button", { name: /choose a color/i })
			.click();
		const card = page.locator(".spectrum-ColorField-card");
		await card.locator(".spectrum-ColorEditor .spectrum-ColorWheel").waitFor({ timeout: 5000 });
		// the eyedropper's tooltip shows on hover, and the first Escape takes only the tooltip away
		const has = await page.evaluate(
			() => typeof (window as unknown as { EyeDropper?: unknown }).EyeDropper === "function",
		);
		if (has) {
			await card.getByRole("button", { name: "Eyedropper", exact: true }).hover();
			const tip = page.getByRole("tooltip");
			await tip.waitFor({ timeout: 3000 });
			expect(await tip.innerText()).toBe("Pick a color from anywhere on the screen");
			await page.keyboard.press("Escape");
			await tip
				.waitFor({ state: "detached", timeout: 3000 })
				.catch(() => tip.waitFor({ state: "hidden", timeout: 3000 }));
			expect(await page.locator(".docs-Stage-canvas .spectrum-ColorField-host.is-open").count()).toBe(1);
			await page.keyboard.press("Escape");
			await page.waitForFunction(() => !document.querySelector(".docs-Stage-canvas .spectrum-ColorField-host.is-open"));
		}
		// a swatch picked in the editor reaches the field
		await page.goto(`${base}/components/color-field?label=Brand+color&value=%232680eb&palette=%23663399,%232680eb`);
		await page
			.locator(".docs-Stage-canvas")
			.getByRole("button", { name: /choose a color/i })
			.click();
		await page.locator(".spectrum-ColorField-card .spectrum-ColorEditor-palette .spectrum-Swatch").first().click();
		await page.waitForFunction(() => new URL(location.href).searchParams.get("value") === "#663399");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("typing a whole icon name sets it, and Reset empties the icon field", async () => {
		const { page, errors } = await open("/components/button?icon=Edit");
		const field = page.getByRole("combobox", { name: /^icon/ });
		expect(await field.inputValue()).toBe("Edit");
		await field.fill("delete");
		await page.waitForFunction(() => new URL(location.href).searchParams.get("icon") === "Delete", undefined, {
			timeout: 5000,
		});
		await page.getByRole("button", { name: "Reset", exact: true }).click();
		await page.waitForTimeout(300);
		expect(await field.inputValue()).toBe("");
		expect(new URL(page.url()).searchParams.get("icon")).toBe(null);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("code samples are highlighted, and show (and copy) exactly their code", async () => {
		const { page, errors } = await open("/get-started");
		const blocks = await page.evaluate(() =>
			[...document.querySelectorAll(".docs-CodeBlock")].map((block: any) => ({
				exact: block.querySelector("pre").textContent === block.code,
				colored: block.querySelectorAll("[class^='docs-Code-']").length,
			})),
		);
		expect(blocks.length).toBeGreaterThan(5);
		expect(blocks.every((b) => b.exact)).toBe(true);
		expect(blocks.every((b) => b.colored > 0)).toBe(true);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("pressing in the icon list (its padding, its scrollbar) keeps it open", async () => {
		const { page } = await open("/components/button");
		const field = page.getByRole("combobox", { name: /^icon/ });
		await field.fill("a");
		const list = page.locator(".spectrum-ComboBox-popup [role=listbox]:visible");
		await list.getByRole("option").first().waitFor();
		await page.waitForTimeout(300);
		const box = (await list.boundingBox())!;
		await page.mouse.click(box.x + box.width / 2, box.y + 2); // the list's own padding, not an option
		await page.waitForTimeout(300);
		expect(await field.getAttribute("aria-expanded")).toBe("true");
		await page.close();
	});

	test("external and mailto: Buttons keep their href", async () => {
		for (const href of ["https://example.com/", "mailto:a@b.test"]) {
			const { page } = await open(`/components/button?href=${encodeURIComponent(href)}`);
			const link = page.locator(".spectrum-Button-host a.spectrum-Button").first();
			expect(await link.getAttribute("href")).toBe(href);
			expect(await link.getAttribute("class")).toContain("external");
			await page.close();
		}
	});
});

/**
 * The Showcase page: whole screens built from the components. Each template is driven the way
 * a person would — typed into, pressed, ticked — and checked by what it shows afterwards.
 */
describe("showcase", () => {
	test("every tab opens its template, says how many lines it took, and keeps itself in the address", async () => {
		const { page, errors } = await open("/showcase");
		const lines = readFileSync(resolve(import.meta.dir, "../apps/docs/src/showcase/lines.generated.ts"), "utf8");
		for (const tab of SHOWCASE_TABS) {
			await page.locator(`.docs-Showcase .spectrum-Tabs [role=tab]`).nth(SHOWCASE_TABS.indexOf(tab)).click();
			await page.waitForTimeout(150);
			expect(await page.locator(`#showcase-${tab} .showcase-Window, #showcase-${tab} .showcase-Cards`).count()).toBe(1);
			const count = new RegExp(`\\b${tab}: (\\d+)`).exec(lines)?.[1];
			expect(await page.locator(".docs-Showcase-lines").textContent()).toContain(` ${count} `);
			expect(new URL(page.url()).searchParams.get("tab")).toBe(tab === "login" ? null : tab);
		}
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the Code tab shows the template's own files, read-only, and keeps itself in the address", async () => {
		const { page, errors } = await open("/showcase?tab=mail");
		await page.getByRole("tab", { name: "Code", exact: true }).click();
		await page.waitForSelector(".docs-Showcase-editor .monaco-editor .view-lines", { timeout: 15000 });
		await page.waitForTimeout(300);
		expect(new URL(page.url()).searchParams.get("view")).toBe("code");
		// Monaco draws spaces as no-break spaces
		const text = async () =>
			((await page.locator(".docs-Showcase-editor .view-lines").textContent()) ?? "").replace(/\u00a0/g, " ");
		expect(await text()).toContain("import { connectStore } from 'simba/store-tag'");
		await page.getByRole("button", { name: "mail.store.imba", exact: true }).click();
		await page.waitForTimeout(500);
		expect(await text()).toContain("import { types } from 'mobx-state-tree'");
		await page.locator(".docs-Showcase-editor .view-lines").click();
		await page.keyboard.type("xyz");
		expect(await text()).not.toContain("xyz");
		await page.getByRole("tab", { name: "Preview", exact: true }).click();
		await page.waitForTimeout(150);
		expect(await page.locator(".showcase-Mail").count()).toBe(1);
		expect(new URL(page.url()).searchParams.get("view")).toBe(null);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("login: the form says what is wrong, then signs in through a pending button", async () => {
		const { page, errors } = await open("/showcase?tab=login");
		const form = page.locator(".showcase-Login-form");
		await form.getByRole("button", { name: "Sign in", exact: true }).click();
		// the button runs its action first and the fields redraw after it: wait for them rather
		// than counting at once, which raced the redraw and failed under load
		await form.getByText("Enter your email address.").waitFor();
		expect(await form.locator(".is-invalid, [aria-invalid=true]").count()).toBeGreaterThan(0);
		await form.locator("input[type=email]").click();
		await page.keyboard.type("ada@example.com");
		await form.locator("input[type=password]").click();
		await page.keyboard.type("correct horse");
		await form.getByRole("button", { name: "Sign in", exact: true }).click();
		await page.waitForSelector(".showcase-Login-form .spectrum-InLineAlert", { timeout: 5000 });
		expect(await form.textContent()).toContain("ada@example.com");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("mail: a message opens when pressed, and archiving it takes it off the list", async () => {
		const { page, errors } = await open("/showcase?tab=mail");
		const rows = page.locator(".showcase-MailRow");
		const before = await rows.count();
		await rows.nth(1).click();
		await page.waitForTimeout(100);
		expect(await page.locator(".showcase-MailReader-subject").textContent()).toBe("Re: Project update");
		await page.locator(".showcase-MailReader").getByRole("button", { name: "Archive", exact: true }).click();
		await page.waitForTimeout(100);
		expect(await rows.count()).toBe(before - 1);
		expect(await page.locator(".showcase-MailReader .spectrum-IllustratedMessage").count()).toBe(1);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("dashboard: the reports tab lists its reports in a table", async () => {
		const { page, errors } = await open("/showcase?tab=dashboard");
		await page.locator(".showcase-Dashboard [role=tab]", { hasText: "Reports" }).click();
		await page.waitForTimeout(150);
		expect(await page.locator(".showcase-Dashboard .spectrum-Table-body [role=row]").count()).toBe(4);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("checkout: removing a line changes the total, and an emptied basket says so", async () => {
		const { page, errors } = await open("/showcase?tab=checkout");
		const total = () => page.locator(".showcase-Checkout-total").textContent();
		const first = await total();
		await page.getByRole("button", { name: "Remove from the basket" }).first().click();
		await page.waitForTimeout(100);
		expect(await total()).not.toBe(first);
		const remove = page.getByRole("button", { name: "Remove from the basket" });
		for (let left = await remove.count(); left > 0; left--) {
			await remove.first().click();
			await page.waitForTimeout(100);
		}
		expect(await page.getByText("Your basket is empty").count()).toBe(1);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("files: the folder can be shown as a list, a grid or columns, and the trail goes back up", async () => {
		const { page, errors } = await open("/showcase?tab=files");
		expect(
			await page
				.locator(".showcase-Files-main .spectrum-AssetList-item, .showcase-Files-main [class*=AssetListItem]")
				.count(),
		).toBeGreaterThan(0);
		await page.getByRole("button", { name: "Grid", exact: true }).click();
		await page.waitForTimeout(150);
		expect(await page.locator(".showcase-Files-grid .spectrum-AssetCard").count()).toBe(3);
		await page.getByRole("button", { name: "Columns", exact: true }).click();
		await page.waitForTimeout(150);
		expect(
			await page
				.locator(".showcase-Files-main .spectrum-MillerColumns, .showcase-Files-main [class*=MillerColumns]")
				.count(),
		).toBeGreaterThan(0);
		await page.getByRole("button", { name: "Grid", exact: true }).click();
		await page.waitForTimeout(150);
		await page.locator(".showcase-Files-bar").getByRole("button", { name: "Files", exact: true }).click();
		await page.waitForTimeout(100);
		expect(await page.locator(".showcase-Files-grid .spectrum-AssetCard").count()).toBe(4);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("admin table: ticking a row brings in the bulk actions, which act on it", async () => {
		const { page, errors } = await open("/showcase?tab=admin");
		const bar = page.locator(".showcase-Admin .spectrum-ActionBar");
		await page
			.locator(".showcase-Admin .spectrum-Table-body [role=row]")
			.first()
			.locator("input[type=checkbox]")
			.check();
		await page.waitForTimeout(150);
		expect(await bar.textContent()).toContain("1 selected");
		await page.getByRole("button", { name: "Suspend", exact: true }).click();
		await page.waitForTimeout(150);
		expect(await page.locator(".showcase-Admin .spectrum-Table-body [role=row]").first().textContent()).toContain(
			"Suspended",
		);
		expect(errors).toEqual([]);
		await page.close();
	});
});

/**
 * The Button's geometry in a set of configurations: its height, and where its icon, label and
 * spinner sit relative to its edges (paddings, gaps, sizes). Text widths are left out, so the
 * snapshot holds across fonts; a Spectrum or Imba upgrade that moves anything shows up as a diff.
 * Update with `bun run e2e --update-snapshots` after checking the change is intended.
 */
const BUTTON_CONFIGS = [
	"",
	"icon=Edit",
	"icon=Edit&iconAfter=true",
	"icon=Edit&hideLabel=true&label=Edit",
	"pending=true",
	"pending=true&icon=Edit&size=XL",
	"size=S&treatment=outline&variant=secondary",
	"href=/x&icon=Edit",
	"href=https://e.com&size=L",
	"disabled=true&href=/x",
];

describe("Button layout", () => {
	test("matches the snapshot", async () => {
		const layout: Record<string, unknown> = {};
		const page = await browser.newPage();
		for (const query of BUTTON_CONFIGS) {
			await page.goto(`${base}/components/button?${query}`);
			await settle(page);
			layout[query || "default"] = await page.evaluate(() => {
				const button = document.querySelector(".docs-Stage-canvas .spectrum-Button")!;
				const b = button.getBoundingClientRect();
				// parts that take space (a pending button hides its icon with display: none)
				const parts = [
					...button.querySelectorAll(".spectrum-Icon, .spectrum-Button-label, .spectrum-ProgressCircle"),
				].filter((el) => el.getClientRects().length > 0);
				// each part: the gap before it (from the button's start edge or the previous part), its
				// top offset, and its size unless it is text; then the padding after the last part
				let previous = b.left;
				const boxes = parts.map((el) => {
					const r = el.getBoundingClientRect();
					const label = el.classList.contains("spectrum-Button-label");
					const kind = label ? "label" : el.classList.contains("spectrum-Icon") ? "icon" : "spinner";
					const box = { kind, before: Math.round(r.left - previous), top: Math.round(r.top - b.top) };
					previous = r.right;
					return label ? box : { ...box, width: Math.round(r.width), height: Math.round(r.height) };
				});
				return {
					element: button.tagName.toLowerCase(),
					height: Math.round(b.height),
					parts: boxes,
					after: Math.round(b.right - previous),
				};
			});
		}
		await page.close();
		expect(layout).toMatchSnapshot();
	});
});

const AXE = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

/** axe-core's accessibility violations on the page (or inside `selector`), as "rule: element". */
async function axeViolations(page: Page, selector?: string, skip: string[] = []): Promise<string[]> {
	if (!(await page.evaluate(() => "axe" in window))) await page.addScriptTag({ content: AXE });
	return page.evaluate(
		async ({ within, skip }) => {
			const result = await (window as any).axe.run(within ?? document, {
				rules: Object.fromEntries(skip.map((rule) => [rule, { enabled: false }])),
			});
			// a contrast failure says which colors and how far short, so one seen once in a long
			// run can be judged without catching it again
			const colors = (v: any) => {
				const d = v.id === "color-contrast" && v.nodes[0].any[0]?.data;
				return d ? ` ${d.fgColor} on ${d.bgColor}, ${d.contrastRatio}:1` : "";
			};
			return result.violations.map(
				(v: any) => `${v.id}: ${v.nodes[0].target.join(" ")} (${v.nodes.length}x)${colors(v)}`,
			);
		},
		{ within: selector, skip },
	);
}

/**
 * Rules a page can't satisfy because of what the page is, rather than what a component does.
 * Keep this list at one entry per reason, with the reason written down.
 */
const AXE_SKIPS: Record<string, string[]> = {};

/**
 * Pages left out of the axe run altogether. The "All presets" view draws every preset of every
 * component at once, open popups included, and the popups whose cards are off screen pile up at
 * the window's edge on top of one another: axe then fails a tooltip's contrast against whichever
 * popup happens to be under it, and the page is slow enough to time out under the full suite's
 * load. Neither says anything about a component. Skipped at the owner's request (26 Dec): look at
 * the page by eye when components or the preview change. Ask before running it here again.
 */
const AXE_SKIPPED_PAGES = new Set(["/preview?view=presets"]);

/**
 * Pages that draw a great deal at once (/preview shows a card for every component; the theme
 * page lists every variable). They pass in a few seconds alone, but share two cores with five
 * other pages in the full suite, so they get longer than the suite's 30 s.
 */
const AXE_SLOW_PAGES = new Set(["/preview", "/theme"]);

/**
 * `settle`, and then whatever wait the preset asks for itself: a Loading with a `delay` shows
 * nothing until it has passed. "networkidle"'s half second used to cover it without saying so.
 */
async function settlePreset(page: Page, values: Record<string, unknown>): Promise<void> {
	await settle(page);
	if (typeof values.delay === "number" && values.delay > 0) await page.waitForTimeout(values.delay + 100);
}

/** The URL query that shows a preset on its component page. */
function presetQuery(values: Record<string, unknown>): string {
	return new URLSearchParams(Object.entries(values).map(([k, v]) => [k, String(v)])).toString();
}

describe("accessibility (axe-core)", () => {
	// one test per page and theme, run side by side (each has its own browser page): each stays
	// short, and the total grows slowly, however many components there are
	for (const scheme of ["light", "dark"] as const) {
		for (const path of ["/", ...pages].filter((p) => !AXE_SKIPPED_PAGES.has(p))) {
			test.concurrent(
				`${path}, every tab, ${scheme}`,
				async () => {
					const page = await browser.newPage({ colorScheme: scheme });
					const found: string[] = [];
					await page.goto(base + path);
					await settle(page);
					const skip = AXE_SKIPS[path] ?? [];
					for (const v of await axeViolations(page, undefined, skip)) found.push(v);
					// the docs page's own section tabs (Options / Code / API / Mods), not any tabs a
					// component on the page happens to draw: those belong to the preview, one of
					// them is disabled on purpose, and clicking it would wait for ever
					for (const tab of await page.locator('.docs-DocTabs [role="tab"]').all()) {
						if ((await tab.getAttribute("aria-selected")) === "true") continue;
						await tab.click();
						// the tab's panel is there once the tab is selected; its code (the editor) once the network is quiet
						await page.waitForFunction((el) => el?.getAttribute("aria-selected") === "true", await tab.elementHandle());
						const panel = await tab.getAttribute("aria-controls");
						if (panel) await page.locator(`#${panel}`).waitFor();
						await settle(page);
						// The page around the tabs (header, sidebar, landmarks) was checked whole on
						// the first tab and does not change with the tab, so the others check their
						// own panel only.
						const within = panel ? `#${panel}` : undefined;
						for (const v of await axeViolations(page, within, skip)) found.push(`[${await tab.innerText()}] ${v}`);
					}
					expect(found).toEqual([]);
					await page.close();
				},
				AXE_SLOW_PAGES.has(path) ? 90_000 : undefined,
			);
		}
	}

	// A whole docs page is loaded for each preset, so the time this takes grows with the presets:
	// about 1.3 seconds each on a quiet machine, and up to 5.7 with the rest of the suite's pages
	// loading alongside (Color field group, measured). Action button (11), Button (10) and the
	// color fields outgrew 30 seconds once every Options field became a simba component. So the
	// limit grows with them: 10 seconds a preset, never under 30.
	for (const spec of docs) {
		const timeout = Math.max(30_000, (spec.presets?.length ?? 0) * 10_000);
		test.concurrent(
			`every preset of ${spec.id}`,
			async () => {
				const page = await browser.newPage();
				const found: string[] = [];
				for (const preset of spec.presets ?? []) {
					await page.goto(`${base}/components/${spec.id}?${presetQuery(preset.values)}`);
					await settlePreset(page, preset.values);
					for (const v of await axeViolations(page, ".docs-Stage-canvas")) found.push(`"${preset.name}" ${v}`);
				}
				expect(found).toEqual([]);
				await page.close();
			},
			timeout,
		);
	}

	test("a pending button keeps its name", async () => {
		const page = await browser.newPage();
		for (const [query, name] of [
			["label=Save&pending=true", "Save pending"],
			["label=Save&icon=Edit&hideLabel=true&pending=true", "Save pending"],
		]) {
			await page.goto(`${base}/components/button?${query}`);
			await page.locator(".docs-Stage-canvas").getByRole("button", { name, exact: true }).waitFor({ timeout: 3000 });
		}
		await page.close();
	});
});

/**
 * Every component's geometry in each of its presets: the component's size (its width only
 * when it holds no text) and, for each Spectrum part inside it, its offset from the top and
 * its size (left out for parts with text). Catches Spectrum or Imba upgrades that move things.
 * Kept in `e2e/snapshots/layout/<id>.json`, one file per component (`file-snapshot.ts`).
 * Update with `bun run e2e:focus <id> --update` after checking the change is intended.
 */
/**
 * No attribute anywhere says `null` or `undefined`.
 *
 * Imba compiles `placeholder=value` to a property assignment, so the usual way of leaving an
 * attribute off — `placeholder=(store.placeholder or null)` — writes the *word* instead: a field
 * with no placeholder showed "null" in grey, every input carried `id="null"`, and `pattern="null"`
 * made a field with writing in it report itself invalid. Only nullable ARIA reflections (`role`,
 * `ariaLabel`) actually drop out, which is why this went unnoticed for so long.
 *
 * It is cheap to check and impossible to argue with, so every component page is checked for it.
 */
describe("attributes carry values, not words", () => {
	for (const spec of docs as DocSpec[]) {
		test.concurrent(`${spec.id} writes no "null" or "undefined" attribute`, async () => {
			const page = await browser.newPage();
			await page.goto(`${base}/components/${spec.id}`);
			await settle(page);
			const bad = await page.evaluate(() => {
				const out: string[] = [];
				for (const el of document.querySelectorAll("*")) {
					for (const a of el.attributes) {
						if (a.value === "null" || a.value === "undefined") {
							out.push(`${el.tagName.toLowerCase()}[${a.name}="${a.value}"]`);
						}
					}
				}
				return out;
			});
			await page.close();
			expect(bad, `${spec.id}: an attribute holds a word where it should hold nothing`).toEqual([]);
		});
	}
});

describe("component layout", () => {
	for (const spec of docs as DocSpec[]) {
		test(`${spec.id} presets match the snapshot`, async () => {
			const page = await browser.newPage();
			const layout: Record<string, unknown> = {};
			for (const preset of spec.presets ?? []) {
				await page.goto(`${base}/components/${spec.id}?${presetQuery(preset.values)}`);
				await settlePreset(page, preset.values);
				// stop animations (an indeterminate spinner rotates its parts) so every run measures the same
				await page.addStyleTag({
					content: "*, *::before, *::after { animation: none !important; transition: none !important; }",
				});
				layout[preset.name] = await page.evaluate((tag) => {
					// Spectrum's own class where there is one; the tag's where Spectrum ships no CSS
					// for that component (the audio player); and the host class last, for a
					// component whose root wraps a Spectrum element rather than being one (the
					// action menu, whose Spectrum part is the menu inside the popup)
					const root = (document.querySelector(`.docs-Stage-canvas .spectrum-${tag}`) ??
						document.querySelector(`.docs-Stage-canvas .spectrum-${tag}-host`))!;
					const r = root.getBoundingClientRect();
					const box = (el: Element) => {
						const b = el.getBoundingClientRect();
						const text = (el.textContent ?? "").trim() !== "";
						return text
							? { top: Math.round(b.top - r.top), height: Math.round(b.height) }
							: { top: Math.round(b.top - r.top), width: Math.round(b.width), height: Math.round(b.height) };
					};
					const parts = [...root.querySelectorAll("[class*='spectrum-']")].map((el) => ({
						// the Spectrum part's own class; where an element has only a modifier class (a UI
						// icon's per-size paths, `spectrum-UIIcon--medium`), that class; else its tag
						part:
							[...el.classList].find((c) => c.startsWith("spectrum-") && !c.includes("--")) ??
							[...el.classList].find((c) => c.startsWith("spectrum-")) ??
							el.tagName.toLowerCase(),
						...box(el),
					}));
					return { ...box(root), parts };
				}, spec.tag);
			}
			await page.close();
			matchFileSnapshot("layout", spec.id, layout);
		});
	}
});

/**
 * Every component's presets in light, dark and Express: the colors the browser computes for
 * the component and each of its Spectrum parts. A new component is covered as soon as it
 * has presets; the Button's variants that no preset shows are in "Button colors" below.
 * Kept in `e2e/snapshots/colors/<id>.json`, one file per component, each colour row once with
 * the presets and themes it appears in (`groupColors` in `file-snapshot.ts`).
 * Update with `bun run e2e:focus <id> --update` after checking the change is intended.
 */
describe("component colors", () => {
	for (const spec of docs as DocSpec[]) {
		test(`${spec.id} presets match the snapshot in light, dark and Express`, async () => {
			const page = await browser.newPage();
			const colors: Record<string, unknown> = {};
			for (const preset of spec.presets ?? []) {
				await page.goto(`${base}/components/${spec.id}?${presetQuery(preset.values)}`);
				await settlePreset(page, preset.values);
				await page.addStyleTag({
					content: "*, *::before, *::after { animation: none !important; transition: none !important; }",
				});
				colors[preset.name] = await page.evaluate((tag) => {
					const html = document.documentElement;
					// Spectrum's own class where there is one; the tag's where Spectrum ships no CSS
					// for that component (the audio player); and the host class last, for a
					// component whose root wraps a Spectrum element rather than being one (the
					// action menu, whose Spectrum part is the menu inside the popup)
					const root = (document.querySelector(`.docs-Stage-canvas .spectrum-${tag}`) ??
						document.querySelector(`.docs-Stage-canvas .spectrum-${tag}-host`))!;
					const parts = [root, ...root.querySelectorAll("[class*='spectrum-']")];
					const out: Record<string, string[]> = {};
					const themes: [string, string[]][] = [
						["light", ["spectrum--light"]],
						["dark", ["spectrum--dark"]],
						["express", ["spectrum--light", "spectrum--express"]],
					];
					for (const [theme, classes] of themes) {
						html.classList.remove("spectrum--light", "spectrum--dark", "spectrum--express");
						html.classList.add(...classes);
						out[theme] = parts.map((el) => {
							const s = getComputedStyle(el);
							// as in the layout snapshot: the part's class, a modifier class, or the tag
							const part =
								[...el.classList].find((c) => c.startsWith("spectrum-") && !c.includes("--")) ??
								[...el.classList].find((c) => c.startsWith("spectrum-")) ??
								el.tagName.toLowerCase();
							return `${part}: ${s.backgroundColor} | ${s.borderTopColor} | ${s.color} | ${s.fill}`;
						});
					}
					return out;
				}, spec.tag);
			}
			await page.close();
			matchFileSnapshot(
				"colors",
				spec.id,
				groupColors(
					(spec.presets ?? []).map((preset) => preset.name),
					colors as Record<string, Record<string, string[]>>,
				),
			);
		});
	}
});

/**
 * A snapshot file whose component has no presets any more (it was renamed or removed) is never
 * compared, so it would sit in the repo for ever, looking checked. Delete the ones named here.
 */
test("every snapshot file belongs to a component with presets", () => {
	const ids = new Set((docs as DocSpec[]).filter((spec) => spec.presets?.length).map((spec) => spec.id));
	const stray = ["layout", "colors"].flatMap((kind) =>
		snapshotIds(kind)
			.filter((id) => !ids.has(id))
			.map((id) => `e2e/snapshots/${kind}/${id}.json`),
	);
	expect(stray).toEqual([]);
});

/**
 * Every Button variant × treatment × state, in light, dark and Express: the colors the
 * browser computes (background, border, text). A Spectrum update or a change to the local
 * variant rules that moves a color shows up as a diff, without comparing screenshots.
 * Update with `bun run e2e --update-snapshots` after checking the change is intended.
 */
describe("Button colors", () => {
	test("match the snapshot in light, dark and Express", async () => {
		const { page, errors } = await open("/components/button");
		const colors = await page.evaluate(
			async (variants) => {
				const html = document.documentElement;
				const host = document.createElement("div");
				document.body.appendChild(host);
				const out: Record<string, string> = {};
				const themes: [string, string[]][] = [
					["light", ["spectrum--light"]],
					["dark", ["spectrum--dark"]],
					["express", ["spectrum--light", "spectrum--express"]],
				];
				for (const [theme, classes] of themes) {
					html.classList.remove("spectrum--light", "spectrum--dark", "spectrum--express");
					html.classList.add(...classes);
					for (const variant of variants)
						for (const treatment of ["fill", "outline"])
							for (const state of ["default", "pending", "disabled"]) {
								host.innerHTML = `<span class="spectrum-Button-host"><button class="spectrum-Button spectrum-Button--${variant} spectrum-Button--${treatment} spectrum-Button--sizeM${state === "pending" ? " is-pending" : ""}"${state === "disabled" ? " disabled" : ""}><span class="spectrum-Button-label">x</span></button></span>`;
								const s = getComputedStyle(host.querySelector("button")!);
								out[`${theme} ${variant} ${treatment} ${state}`] =
									`${s.backgroundColor} | ${s.borderTopColor} | ${s.color}${state === "pending" ? ` | ${s.opacity}` : ""}`;
							}
				}
				host.remove();
				return out;
			},
			["accent", "primary", "secondary", "success", "danger", "warning", "info", "light", "dark"],
		);
		expect(errors).toEqual([]);
		expect(colors).toMatchSnapshot();
		await page.close();
	});
});

describe("Button behaviour in the page", () => {
	test("aria attributes reach the real button, not the wrapper", async () => {
		const { page, errors } = await open("/preview");
		const toggle = page.locator(".docs-PreviewCard .spectrum-Button-host").first();
		const real = toggle.locator("button.spectrum-Button");
		expect(await real.getAttribute("aria-expanded")).toBe("false");
		expect(await real.getAttribute("aria-controls")).toMatch(/^preview-code-/);
		expect(await toggle.getAttribute("aria-expanded")).toBeNull();
		await real.click();
		await page.waitForTimeout(100);
		expect(await real.getAttribute("aria-expanded")).toBe("true");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("focus() on the tag focuses the real button; the live region announces the outcome", async () => {
		const { page, errors } = await open("/form-submit");
		await page.fill("#fs-name-input", "Ada");
		await page.fill("#fs-email-input", "ada@example.com");
		await page.click(".docs-FormDemo-actions .spectrum-Button");
		await page.waitForTimeout(1900);
		const status = page.locator(".docs-FormDemo-actions .spectrum-Button-status").first();
		expect(await status.innerText()).toBe("Sent");
		// the live region is not part of the button's name
		expect(await page.locator(".docs-FormDemo-actions button.spectrum-Button").first().innerText()).toBe("Sent");
		const focused = await page.evaluate(() => {
			const tag = document.querySelector(".docs-FormDemo-actions .spectrum-Button-host") as HTMLElement;
			tag.focus();
			return document.activeElement?.classList.contains("spectrum-Button");
		});
		expect(focused).toBe(true);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("/why: the demo button goes pending → Sent, or Failed when the server fails", async () => {
		const { page, errors } = await open("/why");
		const button = page.locator(".docs-Why-stage button.spectrum-Button");
		await button.click();
		await page.waitForTimeout(300);
		expect(await button.getAttribute("class")).toContain("is-pending");
		await page.waitForTimeout(1300);
		expect(await button.innerText()).toBe("Sent");
		await page.waitForTimeout(2200);
		// the server's answer is a simba Picker: open it and choose "Fails"
		await page.locator(".docs-Why-demoControls .spectrum-Picker").first().click();
		await page.getByRole("option", { name: "Fails" }).click();
		await button.click();
		await page.waitForTimeout(1600);
		expect(await button.innerText()).toBe("Failed");
		// the Button logs a failed action for developers; that one is expected
		expect(errors.filter((e) => !e.includes("pretend failure"))).toEqual([]);
		await page.close();
	});

	test("/why: the home page's call to action leads there", async () => {
		const { page, errors } = await open("/");
		await page.click(".docs-Why-ctas a.spectrum-Button >> nth=0");
		await page.waitForURL(`${base}/why`);
		await page.locator(".docs-Why-title").waitFor();
		expect(errors).toEqual([]);
		await page.close();
	});

	test("fullWidth fills the container", async () => {
		const { page } = await open("/components/button?fullWidth=true");
		const [button, canvas] = await page.evaluate(() => {
			const b = document.querySelector(".docs-Stage-canvas .spectrum-Button")!.getBoundingClientRect().width;
			const c = document
				.querySelector(".docs-Stage-canvas .spectrum-Button-host")!
				.parentElement!.getBoundingClientRect().width;
			return [b, c];
		});
		expect(button).toBeGreaterThan(300); // the preview's form-sized container
		expect(button).toBeGreaterThan(canvas * 0.95);
		await page.close();
	});
});

/**
 * What the batch of components built on top of Spectrum's menu, accordion and asset CSS do
 * once they are in a page: open, turn, play and answer the keyboard. The layout and color
 * snapshots above say how they look; these say how they behave.
 */
describe("Accordion behaviour in the page", () => {
	test("a heading opens its section and turns the chevron", async () => {
		const { page, errors } = await open("/components/accordion");
		const item = page.locator(".docs-Stage-canvas .spectrum-Accordion-item").nth(1);
		expect(await item.evaluate((el) => el.classList.contains("is-open"))).toBe(false);
		await item.locator("button").click();
		await page.waitForTimeout(200);
		expect(await item.evaluate((el) => el.classList.contains("is-open"))).toBe(true);
		// the turn is on a span of ours: a transform on the svg itself never lands
		const turned = await item
			.locator(".spectrum-Accordion-itemChevron")
			.evaluate((el) => getComputedStyle(el).transform);
		expect(turned).toBe("matrix(0, 1, -1, 0, 0, 0)");
		expect(await item.locator("button").getAttribute("aria-expanded")).toBe("true");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("with `single`, opening one section shuts the others", async () => {
		const { page, errors } = await open("/components/accordion?single=true");
		const items = page.locator(".docs-Stage-canvas .spectrum-Accordion-item");
		await items.nth(0).locator("button").click();
		await page.waitForTimeout(150);
		await items.nth(2).locator("button").click();
		await page.waitForTimeout(200);
		const open_ = await items.evaluateAll((els) => els.map((el) => el.classList.contains("is-open")));
		expect(open_.filter(Boolean).length).toBe(1);
		expect(open_[2]).toBe(true);
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Picker behaviour in the page", () => {
	test("the button opens the list, a row is picked, and the button says so", async () => {
		const { page, errors } = await open(
			"/components/picker?label=Country&options=gb%3DUnited+Kingdom%2Cfr%3DFrance%2Cde%3DGermany",
		);
		const button = page.locator(".docs-Stage-canvas .spectrum-Picker");
		expect((await button.innerText()).trim()).toBe("Select an option");
		await button.click();
		await page.waitForTimeout(250);
		expect(
			await page
				.locator(".docs-Stage-canvas .spectrum-Picker-popup")
				.first()
				.evaluate((el) => el.matches(":popover-open")),
		).toBe(true);
		expect(await page.locator(".docs-Stage-canvas .spectrum-Picker-popup [role=option]").count()).toBe(3);
		await page.locator(".docs-Stage-canvas .spectrum-Picker-popup [role=option]", { hasText: "France" }).click();
		await page.waitForTimeout(250);
		expect((await button.innerText()).trim()).toBe("France");
		// the list shuts behind the pick, and the row that was picked is the ticked one
		expect(
			await page
				.locator(".docs-Stage-canvas .spectrum-Picker-popup")
				.first()
				.evaluate((el) => el.matches(":popover-open")),
		).toBe(false);
		await button.click();
		await page.waitForTimeout(250);
		expect(
			await page
				.locator(".docs-Stage-canvas .spectrum-Picker-popup [role=option][aria-selected=true]")
				.allTextContents(),
		).toEqual(["France"]);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("multiple: the list stays open, and the button counts them", async () => {
		const { page, errors } = await open(
			"/components/picker?label=Food&multiple=true&options=a%3DApple%2Cb%3DBanana%2Cc%3DCherry",
		);
		const button = page.locator(".docs-Stage-canvas .spectrum-Picker");
		const rows = page.locator(".docs-Stage-canvas .spectrum-Picker-popup [role=option]");
		await button.click();
		await page.waitForTimeout(250);
		await rows.filter({ hasText: "Cherry" }).click();
		await page.waitForTimeout(200);
		// a multiple stays open: shutting it on every pick is how a page makes a reader open it
		// five times
		expect(
			await page
				.locator(".docs-Stage-canvas .spectrum-Picker-popup")
				.first()
				.evaluate((el) => el.matches(":popover-open")),
		).toBe(true);
		expect((await button.innerText()).trim()).toBe("Cherry");
		await rows.filter({ hasText: "Apple" }).click();
		await page.waitForTimeout(200);
		expect((await button.innerText()).trim()).toBe("2 selected");
		// ticked in the order the options are written, whatever order they were pressed in
		expect(
			await page
				.locator(".docs-Stage-canvas .spectrum-Picker-popup [role=option][aria-selected=true]")
				.allTextContents(),
		).toEqual(["Apple", "Cherry"]);
		await rows.filter({ hasText: "Apple" }).click();
		await page.waitForTimeout(200);
		expect((await button.innerText()).trim()).toBe("Cherry");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the all-row means everything, and the button says so", async () => {
		const { page, errors } = await open(
			"/components/picker?label=Food&multiple=true&allSelector=true&allSelectorText=Everything&options=a%3DApple%2Cb%3DBanana",
		);
		const button = page.locator(".docs-Stage-canvas .spectrum-Picker");
		const rows = page.locator(".docs-Stage-canvas .spectrum-Picker-popup [role=option]");
		expect((await button.innerText()).trim()).toBe("Everything");
		await button.click();
		await page.waitForTimeout(250);
		expect((await rows.first().innerText()).trim()).toBe("Everything");
		expect(await rows.first().getAttribute("aria-selected")).toBe("true");
		await rows.filter({ hasText: "Banana" }).click();
		await page.waitForTimeout(200);
		expect([(await button.innerText()).trim(), await rows.first().getAttribute("aria-selected")]).toEqual([
			"Banana",
			"false",
		]);
		// the all-row clears the others rather than joining them
		await rows.first().click();
		await page.waitForTimeout(200);
		expect((await button.innerText()).trim()).toBe("Everything");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the button form, and the one with nothing but a mark", async () => {
		const { page, errors } = await open("/components/picker?asButton=true&value=b&options=a%3DApple%2Cb%3DBanana");
		const button = page.locator(".docs-Stage-canvas .spectrum-PickerButton");
		expect((await button.innerText()).trim()).toBe("Banana");
		// a mark with nothing but a viewBox has no size of its own, and the fill is a flex row:
		// it grew to the height of the button and pushed the words out of it (batch 12)
		expect(
			await button
				.locator("svg")
				.first()
				.evaluate((el) => Math.round(el.getBoundingClientRect().width)),
		).toBe(10);
		await button.click();
		await page.waitForTimeout(250);
		expect(
			await page
				.locator(".docs-Stage-canvas .spectrum-Picker-popup")
				.first()
				.evaluate((el) => el.matches(":popover-open")),
		).toBe(true);
		await page.keyboard.press("Escape");
		await page.goto(
			`${page.url().split("?")[0]}?asButton=true&iconOnly=true&buttonRounded=true&label=Food&options=a%3DApple%2Cb%3DBanana`,
		);
		await page.waitForTimeout(400);
		// no words at all, so the picker's own label is what a screen reader is given: "Show
		// options", what a button on the end of somebody else's field is called, says nothing
		// about which list this one opens
		expect((await button.innerText()).trim()).toBe("");
		expect(await button.getAttribute("aria-label")).toBe("Food");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the rows are on their way: no list until they are here", async () => {
		const { page, errors } = await open("/components/picker?label=Food&loading=true&options=a%3DApple");
		const button = page.locator(".docs-Stage-canvas .spectrum-Picker");
		expect(await page.locator(".docs-Stage-canvas .spectrum-ProgressCircle").count()).toBe(1);
		expect(await page.locator(".docs-Stage-canvas .spectrum-Picker-chevron").count()).toBe(0);
		await button.click();
		await page.waitForTimeout(250);
		expect(
			await page
				.locator(".docs-Stage-canvas .spectrum-Picker-popup")
				.first()
				.evaluate((el) => el.matches(":popover-open")),
		).toBe(false);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the arrow keys open the list and walk it, Escape gives the button back", async () => {
		const { page, errors } = await open(
			"/components/picker?label=Country&options=gb%3DUnited+Kingdom%2Cfr%3DFrance%2Cde%3DGermany&value=fr",
		);
		const button = page.locator(".docs-Stage-canvas .spectrum-Picker");
		await button.focus();
		await page.keyboard.press("ArrowDown");
		await page.waitForTimeout(300);
		// it opens on the row that is picked rather than at the top of the list
		expect(await page.evaluate(() => document.activeElement?.textContent?.trim())).toBe("France");
		await page.keyboard.press("ArrowDown");
		await page.keyboard.press("Enter");
		await page.waitForTimeout(250);
		expect((await button.innerText()).trim()).toBe("Germany");
		expect(await button.evaluate((el) => document.activeElement === el)).toBe(true);
		await page.keyboard.press("ArrowDown");
		await page.waitForTimeout(250);
		await page.keyboard.press("Escape");
		await page.waitForTimeout(250);
		expect(
			await page
				.locator(".docs-Stage-canvas .spectrum-Picker-popup")
				.first()
				.evaluate((el) => el.matches(":popover-open")),
		).toBe(false);
		expect(await button.evaluate((el) => document.activeElement === el)).toBe(true);
		// a letter picks the next row starting with it, the way a native select does
		await page.keyboard.press("u");
		await page.waitForTimeout(250);
		expect((await button.innerText()).trim()).toBe("United Kingdom");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the chevron turns over while the list is up", async () => {
		const { page, errors } = await open("/components/picker?label=Food&options=a%3DApple%2Cb%3DBanana");
		const chevron = page.locator(".docs-Stage-canvas .spectrum-Picker-chevron");
		// Spectrum's own chevron points right and its ChevronDown class turns it a quarter, so
		// a shut picker is that quarter turn
		expect(await chevron.evaluate((el) => getComputedStyle(el).transform)).toBe("matrix(0, 1, -1, 0, 0, 0)");
		await page.locator(".docs-Stage-canvas .spectrum-Picker").click();
		await page.waitForTimeout(350);
		// three quarters, which points it up. `transform`, not `rotate`: Imba reads `rotate` as
		// its own transform sugar and writes it out as a variable nothing composes into a
		// transform (batch 12)
		expect(await chevron.evaluate((el) => getComputedStyle(el).transform)).toBe("matrix(0, -1, 1, 0, 0, 0)");
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Popover behaviour in the page", () => {
	test("it opens on its anchor, Escape and a press outside put it away", async () => {
		const { page, errors } = await open("/components/popover");
		const popup = page.locator(".docs-Stage-canvas .spectrum-Popover-popup").first();
		const button = page.locator(".docs-Stage-canvas .spectrum-Button").first();
		expect(await popup.evaluate((el) => el.matches(":popover-open"))).toBe(false);
		await button.click();
		await page.waitForTimeout(300);
		expect(await popup.evaluate((el) => el.matches(":popover-open"))).toBe(true);
		// it hangs under the button it was given as an anchor
		const card = (await popup.boundingBox())!;
		const trigger = (await button.boundingBox())!;
		expect(card.y).toBeGreaterThanOrEqual(trigger.y + trigger.height);
		await page.keyboard.press("Escape");
		await page.waitForTimeout(300);
		expect(await popup.evaluate((el) => el.matches(":popover-open"))).toBe(false);
		await button.click();
		await page.waitForTimeout(300);
		expect(await popup.evaluate((el) => el.matches(":popover-open"))).toBe(true);
		// a press anywhere else shuts it, and the press that opened it does not count
		await page.mouse.click(20, 20);
		await page.waitForTimeout(300);
		expect(await popup.evaluate((el) => el.matches(":popover-open"))).toBe(false);
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Radio group behaviour in the page", () => {
	test("picking one button unpicks the rest, and the group reports the value", async () => {
		const { page, errors } = await open("/components/radio?label=Notify+me&value=email");
		const inputs = page.locator(".docs-Stage-canvas .spectrum-Radio-input");
		expect(await inputs.count()).toBe(3);
		expect(await inputs.evaluateAll((els) => els.map((el) => (el as HTMLInputElement).checked))).toEqual([
			true,
			false,
			false,
		]);
		// one name across the set is what makes the browser treat them as one group
		const names = await inputs.evaluateAll((els) => els.map((el) => (el as HTMLInputElement).name));
		expect(new Set(names).size).toBe(1);
		expect(names[0]).toBeTruthy();
		await page.locator(".docs-Stage-canvas .spectrum-Radio", { hasText: "By text" }).click();
		await page.waitForTimeout(250);
		expect(await inputs.evaluateAll((els) => els.map((el) => (el as HTMLInputElement).checked))).toEqual([
			false,
			true,
			false,
		]);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("read-only puts a press back", async () => {
		const { page, errors } = await open("/components/radio?label=Notify+me&value=email&readOnly=true");
		const inputs = page.locator(".docs-Stage-canvas .spectrum-Radio-input");
		await page.locator(".docs-Stage-canvas .spectrum-Radio", { hasText: "By text" }).click();
		await page.waitForTimeout(250);
		expect(await inputs.evaluateAll((els) => els.map((el) => (el as HTMLInputElement).checked))).toEqual([
			true,
			false,
			false,
		]);
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Rating behaviour in the page", () => {
	test("a press rates, pressing the last star again clears it, and the arrows step", async () => {
		const { page, errors } = await open("/components/rating?label=Rate+this+film&value=2");
		const rating = page.locator(".docs-Stage-canvas .spectrum-Rating");
		const stars = page.locator(".docs-Stage-canvas .spectrum-Rating-icon");
		expect(await rating.getAttribute("aria-valuenow")).toBe("2");
		expect(await rating.getAttribute("aria-valuetext")).toBe("2 of 5");
		await stars.nth(3).click();
		await page.waitForTimeout(250);
		expect(await rating.getAttribute("aria-valuenow")).toBe("4");
		expect(await stars.evaluateAll((els) => els.filter((el) => el.classList.contains("is-selected")).length)).toBe(4);
		// pressing the star that is the rating clears it: the only way back to none with a pointer
		await stars.nth(3).click();
		await page.waitForTimeout(250);
		expect(await rating.getAttribute("aria-valuenow")).toBe("0");
		await rating.focus();
		await page.keyboard.press("ArrowRight");
		await page.keyboard.press("ArrowRight");
		await page.waitForTimeout(250);
		expect(await rating.getAttribute("aria-valuenow")).toBe("2");
		await page.keyboard.press("End");
		await page.waitForTimeout(250);
		expect(await rating.getAttribute("aria-valuenow")).toBe("5");
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Quick actions behaviour in the page", () => {
	test("the bar comes up on hover and on focus, and is out of reach while it is down", async () => {
		const { page, errors } = await open("/components/quick-actions");
		const bar = page.locator(".docs-Stage-canvas .spectrum-QuickActions");
		expect(await bar.evaluate((el) => getComputedStyle(el).opacity)).toBe("0");
		// down means out of reach, not merely invisible
		expect(await bar.getAttribute("aria-hidden")).toBe("true");
		await page.locator(".docs-QuickActionsDemo-thing").hover();
		await page.waitForTimeout(350);
		expect(await bar.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
		expect(await bar.getAttribute("aria-hidden")).toBe(null);
		await page.mouse.move(5, 5);
		await page.waitForTimeout(350);
		expect(await bar.evaluate((el) => getComputedStyle(el).opacity)).toBe("0");
		// the half that is usually left out: the keyboard brings it up too
		await page.locator(".docs-QuickActionsDemo-thing").focus();
		await page.waitForTimeout(350);
		expect(await bar.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Menu behaviour in the page", () => {
	test("a menu you can pick from does the picking: one row, or multiple", async () => {
		const { page, errors } = await open("/components/menu?selection=multiple");
		const rows = page.locator(".docs-Stage-canvas .spectrum-Menu-item");
		// the demo starts with the first row ticked, so the tick's column is already there
		expect(await rows.nth(0).getAttribute("aria-checked")).toBe("true");
		await rows.nth(1).click();
		await page.waitForTimeout(150);
		expect(await rows.nth(1).getAttribute("aria-checked")).toBe("true");
		// multiple at a time: the first one stays ticked
		expect(await rows.nth(0).getAttribute("aria-checked")).toBe("true");
		// and a second press takes it off again
		await rows.nth(1).click();
		await page.waitForTimeout(150);
		expect(await rows.nth(1).getAttribute("aria-checked")).toBe("false");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("with single, picking a row unpicks the one before it", async () => {
		const { page, errors } = await open("/components/menu?selection=single");
		const rows = page.locator(".docs-Stage-canvas .spectrum-Menu-item");
		await rows.nth(1).click();
		await page.waitForTimeout(150);
		expect(await rows.nth(1).getAttribute("aria-checked")).toBe("true");
		expect(await rows.nth(0).getAttribute("aria-checked")).toBe("false");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a menu of actions leaves its rows as it found them", async () => {
		const { page, errors } = await open("/components/menu");
		const rows = page.locator(".docs-Stage-canvas .spectrum-Menu-item");
		await rows.nth(1).click();
		await page.waitForTimeout(150);
		// nothing to stay picked: the row is a thing to do, not a setting
		expect(await rows.nth(1).getAttribute("aria-checked")).toBe(null);
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Pagination behaviour in the page", () => {
	test("typing a page number goes to that page, and the field's own change stays inside", async () => {
		const { page, errors } = await open("/components/pagination?variant=explicit&total=20&page=4");
		const field = page.locator(".docs-Stage-canvas .spectrum-Pagination-field");
		await field.fill("7");
		await field.press("Enter");
		await page.waitForTimeout(250);
		expect(new URL(page.url()).searchParams.get("page")).toBe("7");
		// the <input> fires a `change` of its own with no detail on it; it must not reach
		// whatever is listening for the component's own `change`
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a page number past the end lands on the last page", async () => {
		const { page, errors } = await open("/components/pagination?variant=explicit&total=20&page=4");
		const field = page.locator(".docs-Stage-canvas .spectrum-Pagination-field");
		await field.fill("99");
		await field.press("Enter");
		await page.waitForTimeout(250);
		expect(new URL(page.url()).searchParams.get("page")).toBe("20");
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Miller columns behaviour in the page", () => {
	test("a row opens the next column, and a tick can be reached", async () => {
		const { page, errors } = await open("/components/miller-columns?selectable=true");
		const ticks = page.locator(".docs-Stage-canvas input[type=checkbox]");
		expect(await ticks.count()).toBeGreaterThan(0);
		// Spectrum draws the row's states with an overlay that used to sit on top of the box
		await ticks.first().click();
		await page.waitForTimeout(200);
		expect(await ticks.first().isChecked()).toBe(true);
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Progress circle behaviour in the page", () => {
	test("a circle with a value sweeps to a new one, the spinner is left alone", async () => {
		const { page, errors } = await open("/components/progress-circle");
		const mask = page.locator(".docs-Stage-canvas .spectrum-ProgressCircle .spectrum-ProgressCircle-fillSubMask1");
		// the two half-circle masks are turned by transform, so a value that changes has to be
		// eased or it jumps; the indeterminate spinner animates the same property and must not
		// be given a transition on top of its keyframes
		const withValue = await mask.evaluate((el) => getComputedStyle(el).transitionProperty);
		expect(withValue).toBe("transform");
		const spinning = await page.evaluate(() => {
			const circle = document.querySelector(".docs-Stage-canvas .spectrum-ProgressCircle")!;
			circle.classList.add("spectrum-ProgressCircle--indeterminate");
			const read = getComputedStyle(circle.querySelector(".spectrum-ProgressCircle-fillSubMask1")!).transitionProperty;
			circle.classList.remove("spectrum-ProgressCircle--indeterminate");
			return read;
		});
		expect(spinning).toBe("all");
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Action menu behaviour in the page", () => {
	test("the button opens the menu, a row picks and shuts it", async () => {
		const { page, errors } = await open("/components/action-menu");
		const popup = page.locator(".docs-Stage-canvas .spectrum-ActionMenu-popup");
		const button = page.locator(".docs-Stage-canvas .spectrum-ActionMenu-host button").first();
		expect(await popup.evaluate((el) => el.matches(":popover-open"))).toBe(false);
		await button.click();
		await page.waitForTimeout(200);
		expect(await popup.evaluate((el) => el.matches(":popover-open"))).toBe(true);
		// the menu hangs below its button, lined up with the start edge. Measured on the card the
		// reader sees: the popup around it is only where it is placed from, and starts right at
		// the button's edge, with Spectrum's own 8px between that and the card.
		const [menu, trigger] = await page.evaluate(() => {
			const p = document.querySelector(".spectrum-ActionMenu-popup .spectrum-Popover")!.getBoundingClientRect();
			const b = document.querySelector(".spectrum-ActionMenu-host button")!.getBoundingClientRect();
			return [
				{ top: Math.round(p.top), left: Math.round(p.left) },
				{ bottom: Math.round(b.bottom), left: Math.round(b.left) },
			];
		});
		expect(menu.top).toBeGreaterThan(trigger.bottom);
		expect(Math.abs(menu.left - trigger.left)).toBeLessThan(2);
		await page.locator(".spectrum-ActionMenu-item", { hasText: "Rename" }).click();
		await page.waitForTimeout(200);
		expect(await popup.evaluate((el) => el.matches(":popover-open"))).toBe(false);
		expect(await page.locator(".docs-ActionMenuDemo-picked").innerText()).toBe("Rename");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the arrow keys walk the rows, Escape shuts the menu and gives the button back", async () => {
		const { page, errors } = await open("/components/action-menu");
		await page.locator(".docs-Stage-canvas .spectrum-ActionMenu-host button").first().focus();
		await page.keyboard.press("ArrowDown");
		await page.waitForTimeout(250);
		expect(await page.evaluate(() => document.activeElement?.textContent?.trim())).toBe("Rename");
		await page.keyboard.press("ArrowDown");
		expect(await page.evaluate(() => document.activeElement?.textContent?.trim())).toBe("Duplicate");
		// the row that cannot be picked is stepped over, and the walk comes round again: five
		// rows can be reached (Delete is disabled), so five presses land back on the first
		for (let i = 0; i < 4; i++) await page.keyboard.press("ArrowDown");
		expect(await page.evaluate(() => document.activeElement?.textContent?.trim())).toBe("Rename");
		await page.keyboard.press("Escape");
		await page.waitForTimeout(200);
		expect(await page.evaluate(() => document.activeElement?.tagName)).toBe("BUTTON");
		expect(await page.locator(".spectrum-ActionMenu-popup").evaluate((el) => el.matches(":popover-open"))).toBe(false);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a pick is one event, and the demo moves its own ticks", async () => {
		const { page, errors } = await open("/components/action-menu");
		const open_ = async () => {
			await page.locator(".docs-Stage-canvas .spectrum-ActionMenu-host button").first().click();
			await page.waitForTimeout(200);
		};
		// a row's select, the menu's and the action menu's used to reach a page as four events
		// for one press, so anything a page toggled on a pick toggled back again
		await page.evaluate(() => {
			(window as unknown as { picks: string[] }).picks = [];
			document.querySelector(".docs-Stage-canvas .spectrum-ActionMenu-host")!.addEventListener("select", (e) => {
				(window as unknown as { picks: string[] }).picks.push((e as CustomEvent).detail.value);
			});
		});
		const ticks = async () =>
			await page
				.locator(".spectrum-ActionMenu-popup .spectrum-Menu-item")
				.evaluateAll((els) => els.map((el) => `${el.textContent?.trim()}:${el.getAttribute("aria-checked") ?? "-"}`));
		await open_();
		expect(await ticks()).toEqual([
			"Rename:-",
			"Duplicate:-",
			"Sort by name:true",
			"Sort by date:-",
			"Show rulers:true",
			"Delete:-",
		]);
		// one of two rows of a single choice: the tick moves to the row that was picked
		await page.locator(".spectrum-ActionMenu-popup .spectrum-Menu-item", { hasText: "Sort by date" }).click();
		await page.waitForTimeout(200);
		await open_();
		expect(await ticks()).toEqual([
			"Rename:-",
			"Duplicate:-",
			"Sort by name:-",
			"Sort by date:true",
			"Show rulers:true",
			"Delete:-",
		]);
		// a setting: its own tick goes off, which only works if the pick arrives once
		await page.locator(".spectrum-ActionMenu-popup .spectrum-Menu-item", { hasText: "Show rulers" }).click();
		await page.waitForTimeout(200);
		await open_();
		expect(await ticks()).toEqual([
			"Rename:-",
			"Duplicate:-",
			"Sort by name:-",
			"Sort by date:true",
			"Show rulers:false",
			"Delete:-",
		]);
		expect(await page.evaluate(() => (window as unknown as { picks: string[] }).picks)).toEqual(["date", "rulers"]);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a press outside shuts the menu", async () => {
		const { page, errors } = await open("/components/action-menu");
		await page.locator(".docs-Stage-canvas .spectrum-ActionMenu-host button").first().click();
		await page.waitForTimeout(200);
		const canvas = (await page.locator(".docs-Stage-canvas").boundingBox())!;
		await page.mouse.click(canvas.x + 20, canvas.y + 20);
		await page.waitForTimeout(200);
		expect(await page.locator(".spectrum-ActionMenu-popup").evaluate((el) => el.matches(":popover-open"))).toBe(false);
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Audio player behaviour in the page", () => {
	test("the controls wake up once the sound's length is known", async () => {
		const { page, errors } = await open("/components/audio-player");
		const player = page.locator(".docs-Stage-canvas .spectrum-AudioPlayer");
		await page.waitForFunction(
			() => !document.querySelector(".spectrum-AudioPlayer")!.classList.contains("is-disabled"),
		);
		expect(await player.locator(".spectrum-AudioPlayer-time").innerText()).toBe("0:00 / 0:03");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("play and pause, mute, and the speed button step through what they offer", async () => {
		const { page, errors } = await open("/components/audio-player");
		await page.waitForFunction(
			() => !document.querySelector(".spectrum-AudioPlayer")!.classList.contains("is-disabled"),
		);
		const play = page.locator(".spectrum-AudioPlayer button").first();
		expect(await play.getAttribute("aria-label")).toBe("Play");
		await play.click();
		await page.waitForTimeout(250);
		expect(await play.getAttribute("aria-label")).toBe("Pause");
		await play.click();
		await page.waitForTimeout(250);
		expect(await play.getAttribute("aria-label")).toBe("Play");

		const mute = page.locator(".spectrum-AudioPlayer button").nth(1);
		expect(await mute.getAttribute("aria-label")).toBe("Mute");
		await mute.click();
		await page.waitForTimeout(200);
		expect(await mute.getAttribute("aria-label")).toBe("Unmute");
		expect(
			await page.evaluate(() => (document.querySelector(".spectrum-AudioPlayer audio") as HTMLAudioElement).muted),
		).toBe(true);

		const rate = page.locator(".spectrum-AudioPlayer-rate");
		expect(await rate.innerText()).toBe("1×");
		await rate.click();
		await page.waitForTimeout(150);
		expect(await rate.innerText()).toBe("1.5×");
		expect(
			await page.evaluate(
				() => (document.querySelector(".spectrum-AudioPlayer audio") as HTMLAudioElement).playbackRate,
			),
		).toBe(1.5);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the scrubber seeks the sound", async () => {
		const { page, errors } = await open("/components/audio-player");
		await page.waitForFunction(
			() => !document.querySelector(".spectrum-AudioPlayer")!.classList.contains("is-disabled"),
		);
		await page.evaluate(() => {
			const range = document.querySelector(".spectrum-AudioPlayer-scrubber input") as HTMLInputElement;
			range.value = "50";
			range.dispatchEvent(new Event("input", { bubbles: true }));
		});
		await page.waitForTimeout(250);
		const at = await page.evaluate(
			() => (document.querySelector(".spectrum-AudioPlayer audio") as HTMLAudioElement).currentTime,
		);
		expect(at).toBeGreaterThan(1.2);
		expect(at).toBeLessThan(1.8);
		expect(await page.locator(".spectrum-AudioPlayer-time").innerText()).toBe("0:01 / 0:03");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the waveform: bars worked out from the sound, played ones in the accent, and a press seeks", async () => {
		const { page, errors } = await open("/components/audio-player?waveform=true");
		const player = page.locator(".docs-Stage-canvas .spectrum-AudioPlayer");
		await page.waitForFunction(
			() => !document.querySelector(".spectrum-AudioPlayer")!.classList.contains("is-disabled"),
		);
		const wave = player.locator(".spectrum-AudioPlayer-waveform");
		await wave.waitFor({ timeout: 5000 });
		expect(await wave.getAttribute("aria-hidden")).toBe("true");
		expect(await player.locator(".spectrum-AudioPlayer-bar").count()).toBe(96);
		expect(await player.locator(".spectrum-AudioPlayer-bar.is-played").count()).toBe(0);
		const box = (await wave.boundingBox())!;
		await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
		await page.waitForFunction(
			() => (document.querySelector(".spectrum-AudioPlayer audio") as HTMLAudioElement).currentTime > 1.2,
		);
		await page.waitForFunction(
			() => document.querySelectorAll(".docs-Stage-canvas .spectrum-AudioPlayer-bar.is-played").length > 0,
		);
		const played = await player.locator(".spectrum-AudioPlayer-bar.is-played").count();
		expect(played).toBeGreaterThan(40);
		expect(played).toBeLessThan(56);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a sound dropped on the Options panel plays in the preview, and the waveform is 25px", async () => {
		const { page, errors } = await open("/components/audio-player?waveform=true");
		const player = page.locator(".docs-Stage-canvas .spectrum-AudioPlayer");
		await player.locator(".spectrum-AudioPlayer-waveform").waitFor({ timeout: 5000 });
		expect(Math.round((await player.locator(".spectrum-AudioPlayer-waveform").boundingBox())!.height)).toBe(25);
		// the loudest bar stops short of the edges: four fifths of the height
		const tallest = await player
			.locator(".spectrum-AudioPlayer-bar")
			.evaluateAll((bars) => Math.max(...bars.map((b) => Number(b.getAttribute("height")))));
		expect(tallest).toBe(80);
		// a one-second WAV of the browser's own making, chosen in the zone under `src`
		const wav = await page.evaluate(() => {
			const rate = 8000;
			const n = rate;
			const view = new DataView(new ArrayBuffer(44 + n * 2));
			const text = (at: number, s: string) => {
				for (let i = 0; i < s.length; i++) view.setUint8(at + i, s.charCodeAt(i));
			};
			text(0, "RIFF");
			view.setUint32(4, 36 + n * 2, true);
			text(8, "WAVEfmt ");
			view.setUint32(16, 16, true);
			view.setUint16(20, 1, true);
			view.setUint16(22, 1, true);
			view.setUint32(24, rate, true);
			view.setUint32(28, rate * 2, true);
			view.setUint16(32, 2, true);
			view.setUint16(34, 16, true);
			text(36, "data");
			view.setUint32(40, n * 2, true);
			for (let i = 0; i < n; i++) view.setInt16(44 + i * 2, Math.sin(i / 10) * 8000 * (i / n), true);
			return Array.from(new Uint8Array(view.buffer));
		});
		await page.locator(".docs-FileDrop input[type=file]").setInputFiles({
			name: "a-really-long-interview-recording-take-one-final-final-ramp.wav",
			mimeType: "audio/wav",
			buffer: Buffer.from(wav),
		});
		await page.waitForFunction(() =>
			document
				.querySelector(".docs-Stage-canvas .spectrum-AudioPlayer audio")
				?.getAttribute("src")
				?.startsWith("blob:"),
		);
		await page.waitForFunction(
			() => document.querySelector(".docs-Stage-canvas .spectrum-AudioPlayer-time")?.textContent === "0:00 / 0:01",
		);
		// a name too long for the zone is cut short with an ellipsis, and kept whole in its title
		const name = page.locator(".docs-FileDrop .spectrum-DropZone-filled");
		expect(await name.getAttribute("title")).toBe("a-really-long-interview-recording-take-one-final-final-ramp.wav");
		expect(
			await name.evaluate((el) => getComputedStyle(el).textOverflow === "ellipsis" && el.scrollWidth > el.clientWidth),
		).toBe(true);
		const [zone, text] = await Promise.all([
			page.locator(".docs-FileDrop .spectrum-DropZone").boundingBox(),
			name.boundingBox(),
		]);
		expect(text!.x + text!.width).toBeLessThanOrEqual(zone!.x + zone!.width);
		// Reset takes the player back to the example, and the zone lets go of the file too
		await page.getByRole("button", { name: /^reset$/i }).click();
		await page.waitForFunction(() =>
			document
				.querySelector(".docs-Stage-canvas .spectrum-AudioPlayer audio")
				?.getAttribute("src")
				?.endsWith("tone.wav"),
		);
		await page.locator(".docs-FileDrop .spectrum-DropZone-filled").waitFor({ state: "detached", timeout: 3000 });
		expect(errors).toEqual([]);
		await page.close();
	});

	test("built on Well, Slider, Dial and Link: the time and the volume are said in words", async () => {
		const { page, errors } = await open("/components/audio-player?download=true");
		const player = page.locator(".docs-Stage-canvas .spectrum-AudioPlayer");
		await page.waitForFunction(
			() => !document.querySelector(".spectrum-AudioPlayer")!.classList.contains("is-disabled"),
		);
		expect(await player.locator(".spectrum-Well").count()).toBe(1);
		const seek = player.getByRole("slider", { name: "Seek" });
		expect(await seek.getAttribute("aria-valuetext")).toBe("0:00 of 0:03");
		// the slider's own label row isn't drawn: the player says what it is
		expect(await player.locator(".spectrum-Slider-labelContainer").count()).toBe(0);
		const volume = player.getByRole("slider", { name: "Volume" });
		expect(await volume.getAttribute("aria-valuetext")).toBe("100%");
		// turning the dial down sets the sound's volume
		await volume.focus();
		for (let i = 0; i < 10; i++) await volume.press("ArrowLeft");
		// all ten presses land, then the sound and the dial agree (waited for: each press redraws)
		await page.waitForFunction(() => {
			const dial = document.querySelector(".docs-Stage-canvas .spectrum-AudioPlayer input[aria-label=Volume]");
			return dial?.getAttribute("aria-valuetext") === "90%";
		});
		expect(
			await page.evaluate(() => (document.querySelector(".spectrum-AudioPlayer audio") as HTMLAudioElement).volume),
		).toBeCloseTo(0.9, 2);
		// the download is a link to the file, saved under its own name
		const download = player.getByRole("link", { name: "Download" });
		expect(await download.getAttribute("download")).toMatch(/\.(mp3|wav|ogg|m4a)$/);
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Asset list behaviour in the page", () => {
	test("a folder opens and shuts, and says so", async () => {
		const { page, errors } = await open("/components/asset-list");
		// only a folder opens; the files beside it carry no aria-expanded at all
		const row = page.locator(".docs-Stage-canvas [role='treeitem'][aria-expanded]").first();
		const open_ = await row.getAttribute("aria-expanded");
		await row.click();
		await page.waitForTimeout(200);
		expect(await row.getAttribute("aria-expanded")).not.toBe(open_);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("what a folder holds slides in and out, as an accordion's sections do", async () => {
		const { page, errors } = await open("/components/asset-list");
		const children = page.locator(".docs-Stage-canvas .spectrum-AssetList-itemChildrenWrap").first();
		const rows = async () => await children.evaluate((el) => Number.parseFloat(getComputedStyle(el).gridTemplateRows));
		const open_ = await rows();
		expect(open_).toBeGreaterThan(0);
		await page.locator(".docs-Stage-canvas [role='treeitem'][aria-expanded]").first().click();
		await page.waitForTimeout(70);
		const midway = await rows();
		await page.waitForTimeout(600);
		expect(midway).toBeLessThan(open_);
		expect(midway).toBeGreaterThan(0);
		expect(await rows()).toBe(0);
		// shut, it is out of the tab order and out of a screen reader
		expect(await children.evaluate((el) => getComputedStyle(el).visibility)).toBe("hidden");
		expect(errors).toEqual([]);
		await page.close();

		const still = await browser.newContext({ reducedMotion: "reduce" });
		const quiet = await still.newPage();
		await quiet.goto(`${base}/components/asset-list`);
		await settle(quiet);
		expect(
			await quiet
				.locator(".spectrum-AssetList-itemChildrenWrap")
				.first()
				.evaluate((el) => getComputedStyle(el).transitionDuration),
		).toBe("0s, 0s");
		await still.close();
	});
});

/**
 * The cards, the checkbox and the small parts around them, once they are in a page: what a
 * press does, what the keyboard does, and what each one reports back.
 */
describe("Checkbox behaviour in the page", () => {
	test("the words beside the box tick it, and the tick is reported", async () => {
		const { page, errors } = await open("/components/checkbox");
		const input = page.locator(".docs-Stage-canvas .spectrum-Checkbox-input");
		expect(await input.isChecked()).toBe(false);
		// forced: Spectrum lays the input across the whole control, the words included, so
		// Playwright sees the span as covered. A press there does land on the input, which is
		// the point — the words are part of the control
		await page.locator(".docs-Stage-canvas .spectrum-Checkbox-label").click({ force: true });
		await page.waitForTimeout(200);
		expect(await input.isChecked()).toBe(true);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a half-ticked box settles to ticked, not back to empty", async () => {
		const { page, errors } = await open("/components/checkbox?indeterminate=true");
		const input = page.locator(".docs-Stage-canvas .spectrum-Checkbox-input");
		await page.waitForFunction(
			() => (document.querySelector(".spectrum-Checkbox-input") as HTMLInputElement).indeterminate,
		);
		await input.click({ force: true });
		await page.waitForTimeout(200);
		expect(await input.isChecked()).toBe(true);
		expect(await input.evaluate((el: HTMLInputElement) => el.indeterminate)).toBe(false);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a read-only box can be reached and read, and does not change", async () => {
		const { page, errors } = await open("/components/checkbox?readOnly=true&checked=true");
		const input = page.locator(".docs-Stage-canvas .spectrum-Checkbox-input");
		await page.waitForTimeout(200);
		expect(await input.getAttribute("aria-readonly")).toBe("true");
		// not disabled: it is still reachable, which is the whole difference
		expect(await input.isDisabled()).toBe(false);
		await input.click({ force: true });
		await page.waitForTimeout(200);
		expect(await input.isChecked()).toBe(true);
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Card behaviour in the page", () => {
	test("a selectable card answers a click and the Enter key, and says it is pressed", async () => {
		const { page, errors } = await open("/components/card?selectable=true");
		const card = page.locator(".docs-Stage-canvas .spectrum-Card");
		expect(await card.getAttribute("role")).toBe("button");
		expect(await card.getAttribute("aria-pressed")).toBe("false");
		await card.click();
		await page.waitForTimeout(200);
		expect(await card.getAttribute("aria-pressed")).toBe("true");
		await card.press("Enter");
		await page.waitForTimeout(200);
		expect(await card.getAttribute("aria-pressed")).toBe("false");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a card that cannot be picked is a panel, not a control", async () => {
		const { page, errors } = await open("/components/card");
		const card = page.locator(".docs-Stage-canvas .spectrum-Card");
		expect(await card.getAttribute("role")).toBe(null);
		expect(await card.getAttribute("tabindex")).toBe(null);
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Card container behaviour in the page", () => {
	test("the grid fits what the room allows and never draws a card narrower than it was told", async () => {
		const { page, errors } = await open("/components/card-container?minCardWidth=240");
		await page.waitForTimeout(300);
		const widths = await page
			.locator(".docs-Stage-canvas .spectrum-Card-host")
			.evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().width)));
		expect(widths.length).toBe(4);
		for (const width of widths) expect(width).toBeGreaterThanOrEqual(240);
		// the cards of a row line up: one row, one width
		expect(new Set(widths).size).toBeLessThanOrEqual(2);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a scrolling container keeps its cards on one row", async () => {
		const { page, errors } = await open("/components/card-container?scrolls=true");
		await page.waitForTimeout(300);
		const tops = await page
			.locator(".docs-Stage-canvas .spectrum-Card-host")
			.evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().top)));
		expect(new Set(tops).size).toBe(1);
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Dialog behaviour in the page", () => {
	// Spectrum hides a dismissable dialog's buttons; simba keeps them when the page gave some, so
	// a form in a dialog has both the × and its Cancel / Save (dialog.styles.imba, Local styles).
	test("a dismissable dialog shows its × and its buttons together", async () => {
		const { page, errors } = await open("/components/dialog?dismissable=true");
		await page.getByRole("button", { name: "Show the dialog" }).click();
		const dialog = page.locator("dialog[open]");
		await dialog.waitFor();
		expect(await dialog.locator(".spectrum-Dialog-closeButton").count()).toBe(1);
		const group = dialog.locator(".spectrum-Dialog-buttonGroup");
		expect(await group.evaluate((e) => getComputedStyle(e).display)).toBe("flex");
		expect(await dialog.locator(".spectrum-Dialog.isn-Dialog--withButtons").count()).toBe(1);
		// the × sits above the buttons, at the top right
		const close = (await dialog.locator(".spectrum-Dialog-closeButton").boundingBox())!;
		const buttons = (await group.boundingBox())!;
		expect(close.y + close.height).toBeLessThan(buttons.y);
		expect(close.x).toBeGreaterThan(buttons.x);
		await dialog.getByRole("button", { name: "Cancel" }).click();
		await page.waitForTimeout(200);
		expect(await page.locator("dialog[open]").count()).toBe(0);
		expect(errors).toEqual([]);
	});

	test("without dismissable there is no ×, and the buttons are there as before", async () => {
		const { page, errors } = await open("/components/dialog");
		await page.getByRole("button", { name: "Show the dialog" }).click();
		const dialog = page.locator("dialog[open]");
		await dialog.waitFor();
		expect(await dialog.locator(".spectrum-Dialog-closeButton").count()).toBe(0);
		expect(await dialog.getByRole("button", { name: "Confirm" }).isVisible()).toBe(true);
		expect(errors).toEqual([]);
	});
});

describe("Button group behaviour in the page", () => {
	test("the children are marked as items of the group", async () => {
		const { page, errors } = await open("/components/button-group");
		await page.waitForTimeout(300);
		const marked = await page
			.locator(".docs-Stage-canvas .spectrum-ButtonGroup > *")
			.evaluateAll((els) => els.map((el) => el.classList.contains("spectrum-ButtonGroup-item")));
		expect(marked.length).toBe(2);
		expect(marked.every(Boolean)).toBe(true);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("vertical stacks them in a column, each as wide as the widest", async () => {
		const { page, errors } = await open("/components/button-group?vertical=true");
		await page.waitForTimeout(300);
		const boxes = await page.locator(".docs-Stage-canvas .spectrum-ButtonGroup > *").evaluateAll((els) =>
			els.map((el) => {
				const b = el.getBoundingClientRect();
				return { top: Math.round(b.top), width: Math.round(b.width) };
			}),
		);
		expect(new Set(boxes.map((b) => b.top)).size).toBe(2);
		expect(new Set(boxes.map((b) => b.width)).size).toBe(1);
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Clickout behaviour in the page", () => {
	test("a press inside and a press outside are told apart", async () => {
		const { page, errors } = await open("/components/clickout");
		const panel = page.locator(".docs-Stage-canvas .docs-ClickoutDemo-panel");
		const last = page.locator(".docs-Stage-canvas .docs-ClickoutDemo-last");
		await panel.click();
		await page.waitForTimeout(200);
		expect(await last.innerText()).toContain("inside");
		const canvas = (await page.locator(".docs-Stage-canvas").boundingBox())!;
		await page.mouse.click(canvas.x + canvas.width - 20, canvas.y + 20);
		await page.waitForTimeout(200);
		expect(await last.innerText()).toContain("outside");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("switched off, it reports nothing at all", async () => {
		const { page, errors } = await open("/components/clickout?enabled=false");
		const last = page.locator(".docs-Stage-canvas .docs-ClickoutDemo-last");
		const before = await last.innerText();
		await page.locator(".docs-Stage-canvas .docs-ClickoutDemo-panel").click();
		await page.waitForTimeout(200);
		expect(await last.innerText()).toBe(before);
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Coach indicator and clear button in the page", () => {
	test("three rings pulse, and a quiet one is a single still ring", async () => {
		const { page, errors } = await open("/components/coach-indicator");
		expect(await page.locator(".docs-Stage-canvas .spectrum-CoachIndicator-ring").count()).toBe(3);
		await page.close();
		const quiet = await open("/components/coach-indicator?quiet=true");
		expect(await quiet.page.locator(".docs-Stage-canvas .spectrum-CoachIndicator-ring").count()).toBe(1);
		expect(
			await quiet.page
				.locator(".docs-Stage-canvas .spectrum-CoachIndicator-ring")
				.evaluate((el) => getComputedStyle(el).animationName),
		).toBe("none");
		expect(errors).toEqual([]);
		expect(quiet.errors).toEqual([]);
		await quiet.page.close();
	});

	test("the clear button carries a name, and a disabled one cannot be pressed", async () => {
		const { page, errors } = await open("/components/clear-button?label=Clear%20search");
		const button = page.locator(".docs-Stage-canvas .spectrum-ClearButton");
		expect(await button.getAttribute("aria-label")).toBe("Clear search");
		expect(await button.isDisabled()).toBe(false);
		await page.close();
		const off = await open("/components/clear-button?disabled=true");
		expect(await off.page.locator(".docs-Stage-canvas .spectrum-ClearButton").isDisabled()).toBe(true);
		expect(errors).toEqual([]);
		expect(off.errors).toEqual([]);
		await off.page.close();
	});
});

/**
 * What the second pass over this batch changed: a card that holds its words, a cross that
 * grows with its button, rings in the Button's own colors, a gallery card that is picked the
 * way an asset card is, and a section that slides rather than appears.
 */
describe("Second-pass fixes in the page", () => {
	test("a card horizontal wraps its words instead of pushing past its own edge", async () => {
		const title = encodeURIComponent("A really rather long title that has to wrap somewhere");
		const { page, errors } = await open(`/components/card?orientation=horizontal&title=${title}`);
		await page.waitForTimeout(300);
		const fits = await page.locator(".docs-Stage-canvas .spectrum-Card").evaluate((card) => {
			const body = card.querySelector(".spectrum-Card-body")!;
			return body.getBoundingClientRect().right <= card.getBoundingClientRect().right + 1;
		});
		expect(fits).toBe(true);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the clear button's cross grows with the button", async () => {
		const sizes: number[] = [];
		for (const size of ["S", "M", "L", "XL"]) {
			const { page } = await open(`/components/clear-button?size=${size}`);
			sizes.push(
				await page
					.locator(".docs-Stage-canvas .spectrum-ClearButton-icon")
					.evaluate((el) => Math.round(el.getBoundingClientRect().width)),
			);
			await page.close();
		}
		// four sizes, four crosses, each bigger than the last
		expect(sizes).toEqual([...sizes].sort((a, b) => a - b));
		expect(new Set(sizes).size).toBe(4);
	});

	test("a coach indicator takes the Button's colors", async () => {
		const { page, errors } = await open("/components/coach-indicator?variant=danger");
		const ring = await page
			.locator(".docs-Stage-canvas .spectrum-CoachIndicator-ring")
			.first()
			.evaluate((el) => getComputedStyle(el).borderTopColor);
		const button = await open("/components/button?variant=danger");
		const fill = await button.page
			.locator(".docs-Stage-canvas .spectrum-Button")
			.evaluate((el) => getComputedStyle(el).backgroundColor);
		expect(ring).toBe(fill);
		expect(errors).toEqual([]);
		await button.page.close();
		await page.close();
	});

	test("a gallery card is picked the way an asset card is", async () => {
		const { page, errors } = await open("/components/gallery-card?selection=ordered&selected=true&order=2");
		const card = page.locator(".docs-Stage-canvas .spectrum-Card--gallery");
		expect(await card.getAttribute("role")).toBe("checkbox");
		expect(await card.getAttribute("aria-checked")).toBe("true");
		expect(await page.locator(".spectrum-GalleryCard-selectionOrder").innerText()).toBe("2");
		await card.click();
		await page.waitForTimeout(200);
		expect(await card.getAttribute("aria-checked")).toBe("false");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a section slides open, and opens at once for anyone who asked for less motion", async () => {
		const { page, errors } = await open("/components/accordion");
		const content = page
			.locator(".docs-Stage-canvas .spectrum-Accordion-item")
			.nth(1)
			.locator(".spectrum-Accordion-itemContentHost");
		const shut = await content.evaluate((el) => ({
			rows: getComputedStyle(el).gridTemplateRows,
			visibility: getComputedStyle(el).visibility,
		}));
		expect(shut.rows).toBe("0px");
		// out of the tab order and out of a screen reader while it is shut
		expect(shut.visibility).toBe("hidden");
		await page.locator(".docs-Stage-canvas .spectrum-Accordion-item").nth(1).locator("button").click();
		await page.waitForTimeout(60);
		const midway = await content.evaluate((el) => Number.parseFloat(getComputedStyle(el).gridTemplateRows));
		await page.waitForTimeout(600);
		const open_ = await content.evaluate((el) => Number.parseFloat(getComputedStyle(el).gridTemplateRows));
		expect(midway).toBeGreaterThan(0);
		expect(midway).toBeLessThan(open_);
		expect(errors).toEqual([]);
		await page.close();

		const still = await browser.newContext({ reducedMotion: "reduce" });
		const quiet = await still.newPage();
		await quiet.goto(`${base}/components/accordion`);
		await settle(quiet);
		expect(
			await quiet
				.locator(".docs-Stage-canvas .spectrum-Accordion-itemContentHost")
				.first()
				.evaluate((el) => getComputedStyle(el).transitionDuration),
		).toBe("0s, 0s");
		await still.close();
	});

	test("the clickout demo says it is not watching when it is switched off", async () => {
		const { page, errors } = await open("/components/clickout?enabled=false");
		await page.waitForTimeout(300);
		const canvas = (await page.locator(".docs-Stage-canvas").boundingBox())!;
		await page.mouse.click(canvas.x + canvas.width - 20, canvas.y + 20);
		await page.waitForTimeout(200);
		expect(await page.locator(".docs-ClickoutDemo-last").innerText()).toBe("Not watching");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the checkbox's sample shows a function of the page's own being called", async () => {
		const { page, errors } = await open("/components/checkbox");
		for (const tab of await page.getByRole("tab").all()) {
			if ((await tab.innerText()).trim() === "Code") {
				await tab.click();
				break;
			}
		}
		await page.waitForTimeout(1500);
		const code = (await page.locator(".docs-CodeEditor").innerText()).replace(/\s+/g, " ");
		expect(code).toContain("def remember checked");
		expect(code).toContain("@change=(do remember($1.detail.checked))");
		expect(errors).toEqual([]);
		await page.close();
	});
	test("dragging the color area picks a color, and the loupe comes up while the pointer is down", async () => {
		const { page, errors } = await open("/components/color-area");
		const area = page.locator(".docs-Stage-canvas .spectrum-ColorArea");
		const across = page.locator(".docs-Stage-canvas .spectrum-ColorArea-slider").first();
		const box = (await area.boundingBox())!;
		const loupe = page.locator(".docs-Stage-canvas .spectrum-ColorLoupe");
		expect(await loupe.evaluate((el) => getComputedStyle(el).opacity)).toBe("0");
		// press in the middle and drag towards the bottom left: less color, less light
		await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
		await page.mouse.down();
		await page.waitForTimeout(150);
		expect(Number.parseFloat(await loupe.evaluate((el) => getComputedStyle(el).opacity))).toBeGreaterThan(0.5);
		const half = await across.getAttribute("aria-valuetext");
		await page.mouse.move(box.x + box.width * 0.1, box.y + box.height * 0.9);
		await page.waitForTimeout(100);
		const corner = await across.getAttribute("aria-valuetext");
		await page.mouse.up();
		await page.waitForTimeout(250);
		expect(corner).not.toBe(half);
		// a color nobody can picture from two numbers is said in words
		expect(corner).toContain("dark");
		expect(await loupe.evaluate((el) => getComputedStyle(el).opacity)).toBe("0");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the handle and the loupe are painted with the color under them", async () => {
		const { page, errors } = await open("/components/color-area?hue=0&x=1&y=1");
		const inner = page.locator(".docs-Stage-canvas .spectrum-ColorHandle-inner");
		expect(await inner.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe("rgb(255, 0, 0)");
		// the handle has a box of its own: Spectrum's size, not a collapsed one
		const handle = page.locator(".docs-Stage-canvas .spectrum-ColorArea-handle");
		const box = (await handle.boundingBox())!;
		expect(box.width).toBeGreaterThan(8);
		expect(box.height).toBe(box.width);
		// and the loupe's bubble takes the same color, through Spectrum's own variable
		const bubble = page.locator(".docs-Stage-canvas .spectrum-ColorLoupe-inner-border");
		expect(await bubble.evaluate((el) => getComputedStyle(el).fill)).toBe("rgb(255, 0, 0)");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the color area is two real sliders, one per axis, and they answer the arrow keys", async () => {
		const { page, errors } = await open("/components/color-area?x=0.5&y=0.5");
		const inputs = page.locator(".docs-Stage-canvas .spectrum-ColorArea-slider");
		// a square has no role of its own in ARIA, so what the keyboard reaches is a slider each
		expect(await inputs.count()).toBe(2);
		expect(await inputs.first().getAttribute("aria-label")).toBe("Saturation");
		expect(await inputs.nth(1).getAttribute("aria-label")).toBe("Brightness");
		expect(await page.locator(".docs-Stage-canvas .spectrum-ColorArea").getAttribute("role")).toBe("group");
		const handle = page.locator(".docs-Stage-canvas .spectrum-ColorArea-handle");
		const before = await handle.evaluate((el) => (el as HTMLElement).style.left);
		await inputs.first().focus();
		await page.keyboard.press("ArrowRight");
		await page.waitForTimeout(100);
		const stepped = await handle.evaluate((el) => (el as HTMLElement).style.left);
		expect(Number.parseFloat(stepped)).toBeCloseTo(Number.parseFloat(before) + 1, 1);
		// a native range brings the big steps and the ends with it
		await page.keyboard.press("PageUp");
		await page.waitForTimeout(100);
		expect(Number.parseFloat(await handle.evaluate((el) => (el as HTMLElement).style.left))).toBeGreaterThan(
			Number.parseFloat(stepped) + 5,
		);
		await page.keyboard.press("End");
		await page.waitForTimeout(100);
		expect(await handle.evaluate((el) => (el as HTMLElement).style.left)).toBe("100%");
		// the second slider moves the other axis, and up in brightness is up the square
		await inputs.nth(1).focus();
		await page.keyboard.press("ArrowDown");
		await page.waitForTimeout(100);
		expect(Number.parseFloat(await handle.evaluate((el) => (el as HTMLElement).style.top))).toBeGreaterThan(50);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("an OKLCH square is painted rather than drawn, and names its axes for that space", async () => {
		const { page, errors } = await open("/components/color-area?colorSpace=oklch&x=0.5&y=0.7");
		const inputs = page.locator(".docs-Stage-canvas .spectrum-ColorArea-slider");
		expect(await inputs.first().getAttribute("aria-label")).toBe("Chroma");
		expect(await inputs.nth(1).getAttribute("aria-label")).toBe("Lightness");
		const canvas = page.locator(".docs-Stage-canvas .spectrum-ColorArea-canvas");
		expect(await canvas.count()).toBe(1);
		// the gradients are gone: the canvas is the square
		expect(
			await page
				.locator(".docs-Stage-canvas .spectrum-ColorArea-gradient")
				.evaluate((el) => (el as HTMLElement).style.background),
		).toBe("");
		// painted, not blank: the middle of the square has a color in it
		const pixel = await canvas.evaluate((el) => {
			const context = (el as HTMLCanvasElement).getContext("2d")!;
			return Array.from(context.getImageData(48, 48, 1, 1).data);
		});
		expect(pixel[3]).toBe(255);
		expect(pixel[0]! + pixel[1]! + pixel[2]!).toBeGreaterThan(0);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a disabled color area is skipped by the keyboard and ignores a drag", async () => {
		const { page, errors } = await open("/components/color-area?disabled=true");
		const area = page.locator(".docs-Stage-canvas .spectrum-ColorArea");
		const inputs = page.locator(".docs-Stage-canvas .spectrum-ColorArea-slider");
		// a disabled range is out of the tab order on its own; nothing has to manage tabindex
		expect(await inputs.first().isDisabled()).toBe(true);
		const handle = page.locator(".docs-Stage-canvas .spectrum-ColorArea-handle");
		const before = await handle.evaluate((el) => (el as HTMLElement).style.left);
		const box = (await area.boundingBox())!;
		await page.mouse.click(box.x + box.width * 0.2, box.y + box.height * 0.8);
		await page.waitForTimeout(150);
		expect(await handle.evaluate((el) => (el as HTMLElement).style.left)).toBe(before);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the color slider reports a hue in words, and an vertical one runs the other way", async () => {
		const { page, errors } = await open("/components/color-slider");
		const track = page.locator(".docs-Stage-canvas .spectrum-ColorSlider");
		const input = page.locator(".docs-Stage-canvas .spectrum-ColorSlider-slider");
		expect(await input.getAttribute("aria-label")).toBe("Hue");
		expect(await input.getAttribute("aria-orientation")).toBe("horizontal");
		expect(await input.getAttribute("aria-valuetext")).toContain("degrees");
		const box = (await track.boundingBox())!;
		await page.mouse.click(box.x + box.width * 0.75, box.y + box.height / 2);
		await page.waitForTimeout(200);
		expect(Number.parseFloat(await input.inputValue())).toBeCloseTo(75, -1);
		expect(await input.getAttribute("aria-valuetext")).toContain("270 degrees");
		expect(errors).toEqual([]);
		await page.close();

		const vertical = await open("/components/color-slider?vertical=true");
		const column = vertical.page.locator(".docs-Stage-canvas .spectrum-ColorSlider");
		const verticalInput = vertical.page.locator(".docs-Stage-canvas .spectrum-ColorSlider-slider");
		expect(await verticalInput.getAttribute("aria-orientation")).toBe("vertical");
		const columnBox = (await column.boundingBox())!;
		// the top of an vertical track is the far end, not the near one
		await vertical.page.mouse.click(columnBox.x + columnBox.width / 2, columnBox.y + columnBox.height * 0.1);
		await vertical.page.waitForTimeout(200);
		expect(Number.parseFloat(await verticalInput.inputValue())).toBeGreaterThan(80);
		expect(vertical.errors).toEqual([]);
		await vertical.page.close();
	});

	test("each channel draws its own track, and an alpha one sits over a chequerboard", async () => {
		const { page, errors } = await open("/components/color-slider?channel=alpha&alpha=0.5&hue=0");
		const gradient = page.locator(".docs-Stage-canvas .spectrum-ColorSlider-gradient");
		// clear to solid, in the color it was given
		const background = await gradient.evaluate((el) => (el as HTMLElement).style.background);
		expect(background).toContain("linear-gradient");
		expect(await page.locator(".docs-Stage-canvas .spectrum-ColorSlider-checkerboard").count()).toBe(1);
		expect(await page.locator(".docs-Stage-canvas .spectrum-ColorSlider-slider").getAttribute("aria-label")).toBe(
			"Opacity",
		);
		expect(errors).toEqual([]);
		await page.close();

		// an OKLCH lightness track is named for that space
		const oklch = await open("/components/color-slider?colorSpace=oklch&channel=y&y=0.7");
		expect(await oklch.page.locator(".docs-Stage-canvas .spectrum-ColorSlider-slider").getAttribute("aria-label")).toBe(
			"Lightness",
		);
		expect(oklch.errors).toEqual([]);
		await oklch.page.close();
	});

	test("the color wheel places its handle on the ring, and leaves the middle to what is nested there", async () => {
		const { page, errors } = await open("/components/color-wheel?withArea=true&hue=90");
		const wheel = page.locator(".docs-Stage-canvas .spectrum-ColorWheel");
		const input = page.locator(".docs-Stage-canvas .spectrum-ColorWheel-slider");
		// the ring carries no role of its own: it holds the nested area's sliders
		expect(await wheel.getAttribute("role")).toBeNull();
		expect(await input.getAttribute("aria-label")).toBe("Hue");
		expect(await input.getAttribute("aria-valuetext")).toContain("90 degrees");
		// 90 degrees is straight down, and the handle is placed rather than rotated into place
		const handleStyle = await page
			.locator(".docs-Stage-canvas .spectrum-ColorWheel-handle")
			.evaluate((el) => (el as HTMLElement).getAttribute("style"));
		expect(handleStyle).toContain("transform: none");
		const box = (await wheel.boundingBox())!;
		const handleBox = (await page.locator(".docs-Stage-canvas .spectrum-ColorWheel-handle").boundingBox())!;
		expect(handleBox.y).toBeGreaterThan(box.y + box.height * 0.7);
		const area = page.locator(".docs-Stage-canvas .spectrum-ColorArea");
		expect(await area.count()).toBe(1);
		// the square sits in the hole, well inside the ring
		expect((await area.boundingBox())!.width).toBeLessThan(box.width * 0.8);
		// a press on the ring moves the hue: three o'clock is zero, where the gradient starts
		await page.mouse.click(box.x + box.width - 6, box.y + box.height / 2);
		await page.waitForTimeout(200);
		expect(Number.parseFloat(await input.inputValue())).toBeLessThan(10);
		// and the arrows turn it, because a native range is what the keyboard reaches
		await input.focus();
		await page.keyboard.press("ArrowUp");
		await page.waitForTimeout(100);
		expect(Number.parseFloat(await input.inputValue())).toBe(1);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a wheel drag keeps the loupe vertical and leaves the nested square alone", async () => {
		const { page, errors } = await open("/components/color-wheel?withArea=true");
		const input = page.locator(".docs-Stage-canvas .spectrum-ColorWheel-slider");
		const box = (await page.locator(".docs-Stage-canvas .spectrum-ColorWheel").boundingBox())!;
		const centreX = box.x + box.width / 2;
		const centreY = box.y + box.height / 2;
		const reach = box.width / 2 - 8;
		await page.mouse.move(centreX + reach, centreY);
		await page.mouse.down();
		await page.mouse.move(centreX, centreY + reach);
		await page.waitForTimeout(200);
		// the loupe hangs above the handle wherever on the ring the handle is: a handle swung
		// into place by a rotation would carry the loupe round the circle with it
		const loupe = await page
			.locator(".docs-Stage-canvas .spectrum-ColorWheel-handle .spectrum-ColorLoupe")
			.evaluate((el) => {
				const handle = (el.closest(".spectrum-ColorWheel-handle") as HTMLElement).getBoundingClientRect();
				const bubble = el.getBoundingClientRect();
				return {
					above: bubble.bottom <= handle.top + 4,
					offCentre: Math.abs((bubble.left + bubble.right) / 2 - (handle.left + handle.right) / 2),
				};
			});
		expect(loupe.above).toBe(true);
		expect(loupe.offCentre).toBeLessThan(4);
		await page.mouse.up();
		await page.waitForTimeout(200);
		const held = await input.inputValue();
		// a press that starts on the nested square is the square's, even at a corner that
		// pokes past the hole
		const areaBox = (await page.locator(".docs-Stage-canvas .spectrum-ColorArea").boundingBox())!;
		await page.mouse.move(areaBox.x + 3, areaBox.y + 3);
		await page.mouse.down();
		await page.mouse.move(areaBox.x + areaBox.width * 0.7, areaBox.y + areaBox.height * 0.6);
		await page.waitForTimeout(200);
		await page.mouse.up();
		await page.waitForTimeout(200);
		expect(await input.inputValue()).toBe(held);
		expect(
			Number.parseFloat(
				await page
					.locator(".docs-Stage-canvas .spectrum-ColorArea-handle")
					.evaluate((el) => (el as HTMLElement).style.left),
			),
		).toBeGreaterThan(50);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("each color preview shows the color it is picking, written the way its format asks", async () => {
		// a hue handle shows what its own track paints: in OKLCH a lightness of 1 is white at
		// every hue, so a hue slider there used to show white
		const { page, errors } = await open("/components/color-slider?colorSpace=oklch&channel=hue&hue=140");
		const readout = page.locator(".docs-Stage-canvas .docs-ColorReadout-text");
		expect(await readout.innerText()).toMatch(/^#[0-9a-f]{6}$/);
		expect(await readout.innerText()).not.toBe("#ffffff");
		expect(
			await page
				.locator(".docs-Stage-canvas .spectrum-ColorHandle-inner")
				.evaluate((el) => getComputedStyle(el).backgroundColor),
		).not.toBe("rgb(255, 255, 255)");
		expect(errors).toEqual([]);
		await page.close();

		// the format decides how it is written, and the readout says so
		const written = await open("/components/color-area?format=oklch&hue=0");
		expect(await written.page.locator(".docs-Stage-canvas .docs-ColorReadout-text").innerText()).toStartWith("oklch(");
		expect(written.errors).toEqual([]);
		await written.page.close();
	});

	test("turning a color area off leaves its handle where the drag left it", async () => {
		const { page, errors } = await open("/components/color-area");
		const handle = page.locator(".docs-Stage-canvas .spectrum-ColorArea-handle");
		const box = (await page.locator(".docs-Stage-canvas .spectrum-ColorArea").boundingBox())!;
		await page.mouse.click(box.x + box.width * 0.35, box.y + box.height * 0.65);
		await page.waitForTimeout(200);
		const dragged = await handle.evaluate((el) => (el as HTMLElement).style.left);
		expect(Number.parseFloat(dragged)).toBeGreaterThan(20);
		// the playground pushes only what it changed, so this one switch moves nothing else
		await page
			.getByRole("checkbox", { name: /disabled/i })
			.first()
			.click({ force: true });
		await page.waitForTimeout(250);
		expect(await handle.evaluate((el) => (el as HTMLElement).style.left)).toBe(dragged);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the color studio picks with the library's own controls", async () => {
		const { page, errors } = await open("/colors");
		const area = page.locator(".docs-Studio-area .spectrum-ColorArea");
		const box = (await area.boundingBox())!;
		await page.mouse.click(box.x + box.width * 0.3, box.y + box.height * 0.3);
		await page.waitForTimeout(250);
		const picked = await page.locator(".docs-Studio-text input").inputValue();
		expect(picked).toMatch(/^#[0-9a-f]{6}$/);
		// the hue track moves the same color, and the studio's own field follows it
		const hue = (await page.locator(".docs-Field .spectrum-ColorSlider").first().boundingBox())!;
		await page.mouse.click(hue.x + hue.width * 0.8, hue.y + hue.height / 2);
		await page.waitForTimeout(250);
		expect(await page.locator(".docs-Studio-text input").inputValue()).not.toBe(picked);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a coach mark is a dialog named by its own heading, and says which stop it is", async () => {
		const { page, errors } = await open("/components/coach-mark");
		const popover = page.locator(".docs-Stage-canvas .spectrum-CoachMark-popover");
		expect(await popover.getAttribute("role")).toBe("dialog");
		expect(await popover.getAttribute("aria-label")).toBe("Filters");
		expect(await page.locator(".docs-Stage-canvas .spectrum-CoachMark-step").innerText()).toBe("2 of 5");
		expect(await page.locator(".docs-Stage-canvas .spectrum-CoachMark-footer button").count()).toBe(2);
		expect(errors).toEqual([]);
		await page.close();

		// the picture is a file the docs server keeps, not a word the preview knows
		const withImage = await open("/components/coach-mark?image=%2Fimages%2Fcoach-mark.svg");
		const picture = withImage.page.locator(".docs-Stage-canvas .spectrum-CoachMark-image");
		expect(await picture.getAttribute("src")).toBe("/images/coach-mark.svg");
		expect(await picture.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
		expect(withImage.errors).toEqual([]);
		await withImage.page.close();

		// a step without the total it is out of says nothing at all
		const alone = await open("/components/coach-mark?step=0&steps=0");
		expect(await alone.page.locator(".docs-Stage-canvas .spectrum-CoachMark-step").count()).toBe(0);
		expect(alone.errors).toEqual([]);
		await alone.page.close();
	});

	test("a shut coach mark is out of the page, and the button beside it puts it up", async () => {
		const { page, errors } = await open("/components/coach-mark?open=false");
		const popover = page.locator(".docs-Stage-canvas .spectrum-CoachMark-popover");
		const toggle = page.locator(".docs-CoachMarkDemo-controls button");
		expect(await popover.evaluate((el) => getComputedStyle(el).visibility)).toBe("hidden");
		// out of the page means out of the tab order too: a tour's buttons are not reachable
		// before the tour has got to them
		expect(await popover.getAttribute("aria-hidden")).toBe("true");
		await toggle.click();
		await page.waitForTimeout(400);
		expect(await popover.evaluate((el) => getComputedStyle(el).visibility)).toBe("visible");
		expect(await popover.getAttribute("aria-hidden")).toBe("false");
		// and the same button takes it down again
		await toggle.click();
		await page.waitForTimeout(400);
		expect(await popover.evaluate((el) => getComputedStyle(el).visibility)).toBe("hidden");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a rainbow area picks the hue across it, and says so", async () => {
		const { page, errors } = await open("/components/color-area?mode=hue-lightness");
		const inputs = page.locator(".docs-Stage-canvas .spectrum-ColorArea-slider");
		expect(await inputs.first().getAttribute("aria-label")).toBe("Hue");
		expect(await inputs.nth(1).getAttribute("aria-label")).toBe("Brightness");
		// the square is painted, and it really is a rainbow: red at both ends, cyan in the middle
		const canvas = page.locator(".docs-Stage-canvas .spectrum-ColorArea-canvas");
		const colors = await canvas.evaluate((el) => {
			const context = (el as HTMLCanvasElement).getContext("2d")!;
			const at = (x: number) => Array.from(context.getImageData(x, 10, 1, 1).data).slice(0, 3);
			return { left: at(2), middle: at(48), right: at(93) };
		});
		expect(colors.left[0]).toBeGreaterThan(200);
		expect(colors.left[2]).toBeLessThan(60);
		expect(colors.middle[0]).toBeLessThan(60);
		expect(colors.middle[2]).toBeGreaterThan(200);
		// dragging across it moves the hue, which the plain square's across does not
		const box = (await page.locator(".docs-Stage-canvas .spectrum-ColorArea").boundingBox())!;
		await page.mouse.click(box.x + box.width * 0.75, box.y + box.height * 0.2);
		await page.waitForTimeout(200);
		expect(Number.parseFloat(await inputs.first().inputValue())).toBeCloseTo(75, -1);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a drag grows the handle, and letting go shrinks it again", async () => {
		const { page, errors } = await open("/components/color-slider");
		const handle = page.locator(".docs-Stage-canvas .spectrum-ColorSlider-handle");
		const width = async () => Math.round((await handle.boundingBox())!.width);
		const resting = await width();
		const track = (await page.locator(".docs-Stage-canvas .spectrum-ColorSlider").boundingBox())!;
		await page.mouse.move(track.x + track.width * 0.4, track.y + track.height / 2);
		await page.mouse.down();
		await page.waitForTimeout(250);
		expect(await width()).toBeGreaterThan(resting);
		await page.mouse.up();
		await page.waitForTimeout(400);
		// the hidden input still holds the focus here, so a handle keyed on focus alone would
		// stay big until you clicked somewhere else
		expect(await width()).toBe(resting);
		// a keyboard focus does draw the ring, which is what it is for
		await page.keyboard.press("Tab");
		await page.waitForTimeout(250);
		expect(await width()).toBeGreaterThan(resting);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a color area nested in a wheel takes the ring's hue with no wiring", async () => {
		const { page, errors } = await open("/components/color-wheel?withArea=true&hue=20");
		const readout = page.locator(".docs-Stage-canvas .docs-ColorReadout-text");
		// the square starts on the ring's hue rather than its own default
		const started = await readout.innerText();
		expect(started).toMatch(/^#[0-9a-f]{6}$/);
		const box = (await page.locator(".docs-Stage-canvas .spectrum-ColorWheel").boundingBox())!;
		// the bottom of the ring is 90 degrees, and the square follows it there
		await page.mouse.click(box.x + box.width / 2, box.y + box.height - 6);
		await page.waitForTimeout(250);
		expect(await page.locator(".docs-Stage-canvas .spectrum-ColorWheel-slider").inputValue()).toBe("90");
		expect(await readout.innerText()).not.toBe(started);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the wheel's handle sits on its own ring, at whatever size the wheel is", async () => {
		for (const size of ["192px", "320px"]) {
			const { page, errors } = await open(`/components/color-wheel?size=${size}&hue=30`);
			const geometry = await page.evaluate(() => {
				const wheel = document.querySelector(".docs-Stage-canvas .spectrum-ColorWheel") as HTMLElement;
				const handle = document.querySelector(".docs-Stage-canvas .spectrum-ColorWheel-handle") as HTMLElement;
				const wheelBox = wheel.getBoundingClientRect();
				const handleBox = handle.getBoundingClientRect();
				const track = Number.parseFloat(getComputedStyle(wheel).getPropertyValue("--spectrum-colorwheel-track-width"));
				const distance = Math.hypot(
					handleBox.left + handleBox.width / 2 - (wheelBox.left + wheelBox.width / 2),
					handleBox.top + handleBox.height / 2 - (wheelBox.top + wheelBox.height / 2),
				);
				return { distance, radius: wheelBox.width / 2, track };
			});
			// on the middle of the track, which is inside the wheel by at least half the ring
			expect(geometry.distance, size).toBeCloseTo(geometry.radius - geometry.track / 2, 0);
			expect(geometry.distance, size).toBeLessThan(geometry.radius);
			expect(errors).toEqual([]);
			await page.close();
		}
	});

	test("a slider given colors of its own runs through them, and says what it landed on", async () => {
		const { page, errors } = await open(
			"/components/color-slider?colors=%23fee8d2%2C%20%23cfa87a%2C%20%23658bb2&position=0.35",
		);
		const input = page.locator(".docs-Stage-canvas .spectrum-ColorSlider-slider");
		// the channel is gone: this is a track of the page's own colors
		expect(await input.getAttribute("aria-label")).toBe("Color");
		expect(await input.getAttribute("aria-valuetext")).toContain("35%");
		const readout = page.locator(".docs-Stage-canvas .docs-ColorReadout-text");
		const landed = await readout.innerText();
		expect(landed).toMatch(/^#[0-9a-f]{6}$/);
		// mixed between the stops rather than snapped to one
		expect(landed).not.toBe("#fee8d2");
		expect(landed).not.toBe("#cfa87a");
		// the handle is painted with it, and the track is drawn from the list
		expect(
			await page
				.locator(".docs-Stage-canvas .spectrum-ColorHandle-inner")
				.evaluate((el) => getComputedStyle(el).backgroundColor),
		).toBe("rgb(221, 187, 148)");
		// the browser gives the computed gradient back in rgb(), stop for stop
		const gradient = await page
			.locator(".docs-Stage-canvas .spectrum-ColorSlider-gradient")
			.evaluate((el) => (el as HTMLElement).style.background);
		expect(gradient).toContain("rgb(254, 232, 210)");
		expect(gradient).toContain("rgb(101, 139, 178)");
		// and dragging it moves along the range: the far end is the last color in the list
		const track = (await page.locator(".docs-Stage-canvas .spectrum-ColorSlider").boundingBox())!;
		await page.mouse.click(track.x + track.width - 2, track.y + track.height / 2);
		await page.waitForTimeout(200);
		const far = await readout.innerText();
		expect(far).not.toBe(landed);
		expect(Number.parseInt(far.slice(1, 3), 16)).toBeCloseTo(0x65, -1);
		expect(Number.parseInt(far.slice(5, 7), 16)).toBeCloseTo(0xb2, -1);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the loupe sits close to its handle, and turns over near the top of the window", async () => {
		const { page, errors } = await open("/components/color-area");
		const box = (await page.locator(".docs-Stage-canvas .spectrum-ColorArea").boundingBox())!;
		await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
		await page.mouse.down();
		await page.waitForTimeout(250);
		const gap = await page.evaluate(() => {
			const handle = document.querySelector(".docs-Stage-canvas .spectrum-ColorArea-handle")!.getBoundingClientRect();
			const loupe = document.querySelector(".docs-Stage-canvas .spectrum-ColorLoupe")!.getBoundingClientRect();
			return handle.top - loupe.bottom;
		});
		// touching it, near enough to read as one thing
		expect(gap).toBeLessThan(8);
		expect(
			await page
				.locator(".docs-Stage-canvas .spectrum-ColorLoupe")
				.evaluate((el) => el.classList.contains("is-flipped")),
		).toBe(false);
		await page.mouse.up();
		// scrolled so the square is near the top of the window, where a bubble above the
		// handle would be drawn off the edge (clear of the page's own sticky header, which
		// would otherwise take the press)
		await page.evaluate(() => {
			const square = document.querySelector(".docs-Stage-canvas .spectrum-ColorArea") as HTMLElement;
			globalThis.scrollBy(0, square.getBoundingClientRect().top - 70);
		});
		await page.waitForTimeout(250);
		const high = (await page.locator(".docs-Stage-canvas .spectrum-ColorArea").boundingBox())!;
		await page.mouse.move(high.x + high.width / 2, high.y + 4);
		await page.mouse.down();
		await page.mouse.move(high.x + high.width / 2 + 3, high.y + 2);
		await page.waitForTimeout(250);
		expect(
			await page
				.locator(".docs-Stage-canvas .spectrum-ColorLoupe")
				.evaluate((el) => el.classList.contains("is-flipped")),
		).toBe(true);
		await page.mouse.up();
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a wheel drag is pulled onto the ring, wherever the pointer is", async () => {
		const { page, errors } = await open("/components/color-wheel");
		const input = page.locator(".docs-Stage-canvas .spectrum-ColorWheel-slider");
		const box = (await page.locator(".docs-Stage-canvas .spectrum-ColorWheel").boundingBox())!;
		const centreX = box.x + box.width / 2;
		const centreY = box.y + box.height / 2;
		// start in the hole and drag far outside the wheel: the handle stays on the ring at
		// the angle the pointer is at, which is how a color wheel is expected to behave
		await page.mouse.move(centreX + 10, centreY - 10);
		await page.mouse.down();
		await page.mouse.move(centreX + box.width, centreY);
		await page.waitForTimeout(200);
		expect(Number.parseFloat(await input.inputValue())).toBeLessThan(5);
		await page.mouse.move(centreX, centreY + box.height);
		await page.waitForTimeout(200);
		expect(Number.parseFloat(await input.inputValue())).toBeCloseTo(90, 0);
		await page.mouse.up();
		await page.waitForTimeout(150);
		// let go means let go
		const held = await input.inputValue();
		await page.mouse.move(centreX - box.width, centreY);
		await page.waitForTimeout(200);
		expect(await input.inputValue()).toBe(held);
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Combo box behaviour in the page", () => {
	test("typing narrows the list, and a row can be picked with the keyboard", async () => {
		const { page, errors } = await open(
			"/components/combo-box?label=Country&options=gb%3DUnited+Kingdom%2Cfr%3DFrance%2Cde%3DGermany%2Ces%3DSpain%2Cit%3DItaly",
		);
		const field = page.locator(".docs-Stage-canvas .spectrum-Combobox-input");
		await field.click();
		await field.type("fra");
		await page.waitForTimeout(250);
		expect(await page.locator(".docs-Stage-canvas .spectrum-ComboBox-popup [role=option]").allTextContents()).toEqual([
			"France",
		]);
		// the arrows walk the rows without taking the focus out of the field
		await page.keyboard.press("ArrowDown");
		expect(await field.evaluate((el) => document.activeElement === el)).toBe(true);
		expect(await field.getAttribute("aria-activedescendant")).toBeTruthy();
		await page.keyboard.press("Enter");
		await page.waitForTimeout(200);
		expect(await field.inputValue()).toBe("France");
		expect(await page.locator(".docs-Stage-canvas .spectrum-ComboBox-popup [role=listbox]:visible").count()).toBe(0);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("typing points the keyboard at the first row, so Enter takes it", async () => {
		const { page, errors } = await open("/components/combo-box?options=one!%2Ctwo%2Cthree");
		const field = page.locator(".docs-Stage-canvas .spectrum-Combobox-input");
		await field.click();
		await field.type("e");
		await page.waitForTimeout(250);
		// "one" matches too, but it cannot be picked, so the keyboard passes over it
		expect(await page.locator(".docs-Stage-canvas .spectrum-ComboBox-popup [role=option]").allTextContents()).toEqual([
			"one",
			"three",
		]);
		expect(
			await page.locator(".docs-Stage-canvas .spectrum-ComboBox-popup [role=option].is-focused").allTextContents(),
		).toEqual(["three"]);
		await page.keyboard.press("Enter");
		await page.waitForTimeout(200);
		expect(await field.inputValue()).toBe("three");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the spinner sits inside the field, where Spectrum puts it", async () => {
		const { page, errors } = await open("/components/combo-box?label=Country&options=gb%3DUnited+Kingdom&loading=true");
		const field = (await page.locator(".docs-Stage-canvas .spectrum-Combobox").boundingBox())!;
		const spinner = (await page.locator(".docs-Stage-canvas .spectrum-ProgressCircle").boundingBox())!;
		expect(spinner.x).toBeGreaterThan(field.x);
		expect(spinner.x + spinner.width).toBeLessThan(field.x + field.width);
		expect(spinner.y).toBeGreaterThan(field.y);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the button opens the list, Escape shuts it, and the field keeps the focus", async () => {
		const { page, errors } = await open(
			"/components/combo-box?label=Country&options=gb%3DUnited+Kingdom%2Cfr%3DFrance%2Cde%3DGermany%2Ces%3DSpain%2Cit%3DItaly",
		);
		await page.locator(".docs-Stage-canvas .spectrum-Combobox-button").click();
		await page.waitForTimeout(250);
		expect(await page.locator(".docs-Stage-canvas .spectrum-ComboBox-popup [role=option]").count()).toBeGreaterThan(3);
		await page.keyboard.press("Escape");
		await page.waitForTimeout(200);
		expect(await page.locator(".docs-Stage-canvas .spectrum-ComboBox-popup [role=listbox]:visible").count()).toBe(0);
		expect(
			await page.locator(".docs-Stage-canvas .spectrum-Combobox-input").evaluate((el) => document.activeElement === el),
		).toBe(true);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a row that cannot be picked is passed over by the arrows", async () => {
		const { page, errors } = await open("/components/combo-box?options=one,two!,three");
		const field = page.locator(".docs-Stage-canvas .spectrum-Combobox-input");
		await field.click();
		await page.waitForTimeout(250);
		await page.keyboard.press("ArrowDown");
		await page.waitForTimeout(150);
		await page.keyboard.press("ArrowDown");
		await page.waitForTimeout(150);
		const active = await field.getAttribute("aria-activedescendant");
		const row = page.locator(`#${active}`);
		expect(await row.innerText()).toBe("three");
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Date picker behaviour in the page", () => {
	test("the calendar opens on the field, and a day can be pressed", async () => {
		const { page, errors } = await open("/components/date-picker?label=Starts&value=2027-03-10");
		await page.locator(".docs-Stage-canvas .spectrum-DatePicker-input").click();
		await page.waitForTimeout(300);
		expect(await page.locator(".spectrum-Calendar-day").count()).toBe(42);
		expect(await page.locator(".spectrum-Calendar-title").innerText()).toBe("March 2027");
		await page.locator("[data-day='2027-03-18']").click();
		await page.waitForTimeout(250);
		expect(await page.locator(".docs-Stage-canvas .spectrum-DatePicker-input").inputValue()).toContain("18");
		// a single day is all the calendar was open for
		expect(await page.locator(".spectrum-Calendar-day:visible").count()).toBe(0);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the arrows walk the grid and the page turns at the edges of the month", async () => {
		const { page, errors } = await open("/components/date-picker?label=Starts&value=2027-03-10");
		await page.locator(".docs-Stage-canvas .spectrum-DatePicker-input").click();
		await page.waitForTimeout(300);
		const focused = () => page.evaluate(() => document.activeElement?.getAttribute("data-day"));
		expect(await focused()).toBe("2027-03-10");
		await page.keyboard.press("ArrowRight");
		expect(await focused()).toBe("2027-03-11");
		await page.keyboard.press("ArrowDown");
		expect(await focused()).toBe("2027-03-18");
		await page.keyboard.press("PageUp");
		await page.waitForTimeout(200);
		expect(await page.locator(".spectrum-Calendar-title").innerText()).toBe("February 2027");
		await page.keyboard.press("Escape");
		await page.waitForTimeout(200);
		expect(await page.locator(".spectrum-Calendar-day:visible").count()).toBe(0);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a range takes two presses and stays open in between", async () => {
		const { page, errors } = await open("/components/date-picker?range=true&label=Stay&value=&end=");
		const fields = page.locator(".docs-Stage-canvas .spectrum-DatePicker-input");
		await fields.first().click();
		await page.waitForTimeout(300);
		const day = (n: number) => page.locator(".spectrum-Calendar-day").nth(n);
		await day(10).click();
		await page.waitForTimeout(200);
		// still open, waiting for the far end (the days of the month on show are the visible ones)
		expect(await page.locator(".spectrum-Calendar-day:visible").count()).toBeGreaterThan(27);
		expect(await fields.last().inputValue()).toBe("");
		await day(14).click();
		await page.waitForTimeout(250);
		// both ends are held now, each in its own field
		expect(await fields.first().inputValue()).not.toBe("");
		expect(await fields.last().inputValue()).not.toBe("");
		expect(await page.locator(".spectrum-Calendar-day:visible").count()).toBe(0);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("days outside the bounds cannot be pressed, and the months stop with them", async () => {
		const { page, errors } = await open(
			"/components/date-picker?label=Starts&value=2027-03-10&min=2027-03-01&max=2027-03-31",
		);
		await page.locator(".docs-Stage-canvas .spectrum-DatePicker-input").click();
		await page.waitForTimeout(300);
		expect(await page.locator("[data-day='2027-02-28']").getAttribute("class")).toContain("is-disabled");
		expect(await page.locator(".spectrum-Calendar-prevMonth").isDisabled()).toBe(true);
		expect(await page.locator(".spectrum-Calendar-nextMonth").isDisabled()).toBe(true);
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Dial, counter, countdown and cycle button in the page", () => {
	test("the dial turns to where it is dragged, and the ends are the ends", async () => {
		const { page, errors } = await open("/components/dial?label=Volume&value=40");
		const knob = (await page.locator(".docs-Stage-canvas .spectrum-Dial-controls").boundingBox())!;
		const middle = { x: knob.x + knob.width / 2, y: knob.y + knob.height / 2 };
		const value = () => page.locator(".docs-Stage-canvas .spectrum-Dial-input").inputValue();
		const drag = async (dx: number, dy: number) => {
			await page.mouse.move(middle.x, middle.y);
			await page.mouse.down();
			await page.mouse.move(middle.x + dx, middle.y + dy, { steps: 4 });
			await page.mouse.up();
			await page.waitForTimeout(150);
		};
		// down and to the left is the low end, down and to the right the high one
		await drag(-40, 40);
		expect(await value()).toBe("0");
		await drag(40, 40);
		expect(await value()).toBe("100");
		// straight up is half way round the sweep
		await drag(0, -40);
		expect(await value()).toBe("50");
		expect(await page.locator(".spectrum-Dial-handle").getAttribute("style")).toContain("rotate(90");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the counter ends on its value, and says so where a screen reader can read it", async () => {
		const { page, errors } = await open("/components/counter?value=1200&decimals=0&duration=200");
		await page.waitForTimeout(600);
		expect(await page.locator(".docs-Stage-canvas .spectrum-Counter-value").innerText()).toBe("1,200");
		expect(await page.locator(".docs-Stage-canvas .spectrum-Counter-final").innerText()).toBe("1,200");
		expect(await page.locator(".docs-Stage-canvas .spectrum-Counter-value").getAttribute("aria-hidden")).toBe("true");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the countdown counts in the units it was given, and names them for a screen reader", async () => {
		const { page, errors } = await open("/components/countdown?to=2099-01-01T00:00:00Z&units=days,hours");
		await page.waitForTimeout(400);
		const parts = await page.locator(".docs-Stage-canvas .spectrum-Countdown-part").count();
		expect(parts).toBe(2);
		const label = await page.locator(".docs-Stage-canvas .spectrum-Countdown").getAttribute("aria-label");
		expect(label).toContain("days");
		expect(await page.locator(".docs-Stage-canvas .spectrum-Countdown").getAttribute("role")).toBe("timer");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the cycle button steps to the next state and says which it is in", async () => {
		const { page, errors } = await open(
			"/components/cycle-button?states=play%2Cpause&icons=Play%2CPause&labels=Play%2CPause",
		);
		const button = page.locator(".docs-Stage-canvas .spectrum-CycleButton button");
		expect(await button.getAttribute("aria-label")).toBe("Play");
		// it moves on rather than staying pressed, so it is not a toggle
		expect(await button.getAttribute("aria-pressed")).toBe(null);
		await button.click();
		await page.waitForTimeout(250);
		expect(await button.getAttribute("aria-label")).toBe("Pause");
		await button.click();
		await page.waitForTimeout(250);
		expect(await button.getAttribute("aria-label")).toBe("Play");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a device mockup puts what it is given in the frame, and hides a picture with nothing to say", async () => {
		const { page, errors } = await open(
			"/components/device-mockup?kind=both&url=simba.dev&screen=%2Fimages%2Fscreen.svg",
		);
		expect(await page.locator(".docs-Stage-canvas .spectrum-DeviceMockup-browser").count()).toBe(1);
		expect(await page.locator(".docs-Stage-canvas .spectrum-DeviceMockup-phone").count()).toBe(1);
		expect(await page.locator(".docs-Stage-canvas .spectrum-DeviceMockup-url").innerText()).toBe("simba.dev");
		expect(
			await page.locator(".docs-Stage-canvas .spectrum-DeviceMockup-image").first().getAttribute("aria-hidden"),
		).toBe("true");
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Fields say whether what they hold is right", () => {
	test("a combo box draws Spectrum's own mark, inside the field", async () => {
		const { page, errors } = await open(
			"/components/combo-box?label=Country&options=gb%3DUnited+Kingdom&value=gb&validation=valid",
		);
		const mark = page.locator(".docs-Stage-canvas .spectrum-Textfield-validationIcon");
		expect(await mark.count()).toBe(1);
		const field = (await page.locator(".docs-Stage-canvas .spectrum-Combobox").boundingBox())!;
		const box = (await mark.boundingBox())!;
		expect(box.x).toBeGreaterThan(field.x);
		// clear of the button at the end of the field
		expect(box.x + box.width).toBeLessThan(field.x + field.width - 20);
		expect(await page.locator(".docs-Stage-canvas .spectrum-Combobox-input").getAttribute("aria-invalid")).toBe(
			"false",
		);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a dial has no field to color, so it wears the ring the controls share", async () => {
		const { page, errors } = await open("/components/dial?label=Volume&value=95&validation=invalid");
		const dial = page.locator(".docs-Stage-canvas .spectrum-Dial");
		expect(await dial.getAttribute("class")).toContain("spectrum-Validated");
		expect(await dial.getAttribute("class")).toContain("is-invalid");
		const outline = await dial.evaluate((el) => getComputedStyle(el).outlineColor);
		expect(outline).not.toBe("rgba(0, 0, 0, 0)");
		expect(await page.locator(".docs-Stage-canvas .spectrum-Dial-input").getAttribute("aria-invalid")).toBe("true");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a field told to fill its column does", async () => {
		const { page, errors } = await open("/components/combo-box?label=Country&options=gb%3DUK&fullWidth=true");
		const stage = (await page.locator(".docs-Stage-canvas").boundingBox())!;
		const field = (await page.locator(".docs-Stage-canvas .spectrum-Combobox").boundingBox())!;
		// Spectrum's own width is 192px; filling the column is wider than that
		expect(field.width).toBeGreaterThan(192);
		expect(field.width).toBeLessThanOrEqual(stage.width);
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("A combo box that takes multiple", () => {
	const MANY =
		"/components/combo-box?label=Countries&multiple=true&options=gb%3DUnited+Kingdom%2Cfr%3DFrance%2Cjp%3DJapan";

	test("rows tick, the list stays open, and the field counts what is picked", async () => {
		const { page, errors } = await open(MANY);
		await page.locator(".docs-Stage-canvas .spectrum-Combobox-button").click();
		await page.waitForTimeout(300);
		expect(
			await page
				.locator(".docs-Stage-canvas .spectrum-ComboBox-popup [role=listbox]")
				.getAttribute("aria-multiselectable"),
		).toBe("true");
		await page.locator(".docs-Stage-canvas .spectrum-ComboBox-popup [role=option]").nth(1).click();
		await page.waitForTimeout(200);
		// still open, because picking multiple means picking again
		expect(await page.locator(".docs-Stage-canvas .spectrum-ComboBox-popup [role=option]:visible").count()).toBe(3);
		await page.locator(".docs-Stage-canvas .spectrum-ComboBox-popup [role=option]").nth(2).click();
		await page.waitForTimeout(250);
		expect(
			await page.locator(".docs-Stage-canvas .spectrum-ComboBox-popup [role=option][aria-selected=true]").count(),
		).toBe(2);
		expect(await page.locator(".docs-Stage-canvas .spectrum-Combobox-input").inputValue()).toBe("2 selected");
		// and the ticks are drawn on the rows that were picked
		expect(
			await page.locator(".docs-Stage-canvas .spectrum-ComboBox-popup [role=option] .spectrum-Menu-checkmark").count(),
		).toBe(2);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("picking again unticks, and the field goes back to naming the one left", async () => {
		const { page, errors } = await open(`${MANY}&values=fr,jp`);
		expect(await page.locator(".docs-Stage-canvas .spectrum-Combobox-input").inputValue()).toBe("2 selected");
		await page.locator(".docs-Stage-canvas .spectrum-Combobox-button").click();
		await page.waitForTimeout(300);
		await page.locator(".docs-Stage-canvas .spectrum-ComboBox-popup [role=option]").nth(2).click();
		await page.waitForTimeout(250);
		expect(await page.locator(".docs-Stage-canvas .spectrum-Combobox-input").inputValue()).toBe("France");
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("The date picker's range, as it is drawn", () => {
	const RANGE = "/components/date-picker?range=true&label=Stay&value=2027-03-10&end=2027-03-17&month=2027-03-01";

	test("two fields with a dash between them, each holding one end", async () => {
		const { page, errors } = await open(RANGE);
		const fields = page.locator(".docs-Stage-canvas .spectrum-DatePicker-input");
		expect(await fields.count()).toBe(2);
		expect(await fields.first().inputValue()).toContain("10");
		expect(await fields.last().inputValue()).toContain("17");
		expect(await page.locator(".docs-Stage-canvas .spectrum-DatePicker-rangeDash").count()).toBe(1);
		// the field is a field: Spectrum hides a read-only one's border, and ours brings it back
		const border = await fields.first().evaluate((el) => getComputedStyle(el).borderColor);
		expect(border).not.toBe("rgba(0, 0, 0, 0)");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the strip runs from one end to the other, with a cap at each end", async () => {
		const { page, errors } = await open(RANGE);
		await page.locator(".docs-Stage-canvas .spectrum-DatePicker-input").first().click();
		await page.waitForTimeout(350);
		const painted = await page.evaluate(() => {
			const read = (iso: string) => {
				const el = document.querySelector(`[data-day='${iso}']`);
				if (!el) return null;
				const style = getComputedStyle(el);
				return {
					strip: style.backgroundColor,
					cap: getComputedStyle(el, "::before").backgroundColor,
					cls: el.className,
				};
			};
			return {
				start: read("2027-03-10"),
				middle: read("2027-03-13"),
				end: read("2027-03-17"),
				out: read("2027-03-18"),
			};
		});
		const clear = "rgba(0, 0, 0, 0)";
		// every day from one end to the other is striped
		expect(painted.start?.strip).not.toBe(clear);
		expect(painted.middle?.strip).not.toBe(clear);
		expect(painted.end?.strip).not.toBe(clear);
		expect(painted.out?.strip).toBe(clear);
		// and only the two ends wear the circle
		expect(painted.start?.cap).not.toBe(clear);
		expect(painted.end?.cap).not.toBe(clear);
		expect(painted.middle?.cap).toBe(clear);
		expect(painted.start?.cls).toContain("is-selection-start");
		expect(painted.end?.cls).toContain("is-selection-end");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("two presses always make a new range, and the end field changes only the end", async () => {
		const { page, errors } = await open(RANGE);
		const fields = page.locator(".docs-Stage-canvas .spectrum-DatePicker-input");
		await fields.first().click();
		await page.waitForTimeout(300);
		await page.locator("[data-day='2027-03-03']").click();
		await page.waitForTimeout(200);
		expect(await fields.last().inputValue()).toBe("");
		await page.locator("[data-day='2027-03-06']").click();
		await page.waitForTimeout(250);
		expect(await fields.first().inputValue()).toContain("3");
		expect(await fields.last().inputValue()).toContain("6");
		// the far field picks up where the next press lands
		await fields.last().click();
		await page.waitForTimeout(300);
		await page.locator("[data-day='2027-03-20']").click();
		await page.waitForTimeout(250);
		expect(await fields.first().inputValue()).toContain("3");
		expect(await fields.last().inputValue()).toContain("20");
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("What a control reports reaches the page around it", () => {
	test("turning the dial writes the value into the playground and the link", async () => {
		const { page, errors } = await open("/components/dial?label=Volume&value=40&showValue=true");
		const knob = (await page.locator(".docs-Stage-canvas .spectrum-Dial-controls").boundingBox())!;
		const middle = { x: knob.x + knob.width / 2, y: knob.y + knob.height / 2 };
		await page.mouse.move(middle.x, middle.y);
		await page.mouse.down();
		await page.mouse.move(middle.x + 40, middle.y + 40, { steps: 4 });
		await page.mouse.up();
		await page.waitForTimeout(300);
		expect((await page.locator(".docs-Stage-canvas .spectrum-Dial-value").innerText()).trim()).toBe("100");
		// the options form and the shareable link follow the control, not the other way round
		expect(
			await page
				.locator(".docs-PropsForm")
				.getByRole("spinbutton", { name: /^value( •)?$/ })
				.inputValue(),
		).toBe("100");
		expect(page.url()).toContain("value=100");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a half-on cycle button settles on the next press, and says which state it is in", async () => {
		const { page, errors } = await open("/components/cycle-button?states=on,off&labels=On,Off&indeterminate=true");
		const button = page.locator(".docs-Stage-canvas .spectrum-CycleButton button");
		expect(await page.locator(".docs-Stage-canvas .spectrum-CycleButton-dash").count()).toBe(1);
		await button.click();
		await page.waitForTimeout(250);
		expect(await page.locator(".docs-Stage-canvas .spectrum-CycleButton-dash").count()).toBe(0);
		expect(await button.getAttribute("aria-label")).toBe("On");
		await button.click();
		await page.waitForTimeout(250);
		expect(await button.getAttribute("aria-label")).toBe("Off");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a countdown past its moment says so in words", async () => {
		const { page, errors } = await open("/components/countdown?to=2020-01-01T00:00:00Z&countUp=true&units=days");
		await page.waitForTimeout(400);
		const ago = await page.locator(".docs-Stage-canvas .spectrum-Countdown-ago").innerText();
		expect(ago).toContain("ago");
		expect(await page.locator(".docs-Stage-canvas .spectrum-Countdown").getAttribute("aria-label")).toContain("ago");
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("Batch 13 behaviour in the page", () => {
	test("a status light says what it is for, and a live one announces changes", async () => {
		const { page, errors } = await open("/components/status-light?label=Deploying&variant=positive&live=true");
		const light = page.locator(".docs-Stage-canvas .spectrum-StatusLight");
		expect((await light.innerText()).trim()).toBe("Deploying");
		expect(await light.getAttribute("aria-live")).toBe("polite");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a steplist marks what is done, what is current and what is still to come", async () => {
		const { page, errors } = await open("/components/steplist?steps=Cart%2CDelivery%2CPayment%2CDone&at=1");
		const items = page.locator(".docs-Stage-canvas .spectrum-Steplist-item");
		expect(await items.count()).toBe(4);
		expect(await items.nth(0).evaluate((el) => el.className)).toContain("is-complete");
		expect(await items.nth(1).getAttribute("aria-current")).toBe("step");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("an interactive steplist jumps to the step that is pressed", async () => {
		const { page, errors } = await open(
			"/components/steplist?steps=Cart%2CDelivery%2CPayment&at=0&interactive=true&showLabels=true",
		);
		await page.locator(".docs-Stage-canvas .spectrum-Steplist-markerTarget").nth(2).click();
		await page.waitForTimeout(250);
		expect(page.url()).toContain("at=2");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a split button acts on its main half and opens its list on the chevron", async () => {
		const { page, errors } = await open("/components/split-button?label=Save");
		const halves = page.locator(".docs-Stage-canvas .spectrum-SplitButton button");
		expect(await halves.count()).toBe(2);
		await halves.nth(1).click();
		await page.waitForTimeout(300);
		expect(
			await page
				.locator(".spectrum-SplitButton-popup")
				.first()
				.evaluate((el) => el.matches(":popover-open")),
		).toBe(true);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a stepper steps its number, keeps it on a step, and stops at its bounds", async () => {
		const { page, errors } = await open("/components/stepper?label=Copies&value=1&min=1&max=3&step=1");
		const input = page.locator(".docs-Stage-canvas .spectrum-Stepper-input");
		const up = page.locator(".docs-Stage-canvas .spectrum-InfieldButton--top");
		await up.click();
		await page.waitForTimeout(250);
		expect(await input.inputValue()).toBe("2");
		await up.click();
		await page.waitForTimeout(250);
		// it stops at the top, and the button that would go past it is off — so it cannot be
		// pressed again from here
		expect(await input.inputValue()).toBe("3");
		expect(await up.isDisabled()).toBe(true);
		await input.press("ArrowDown");
		await page.waitForTimeout(250);
		expect(await input.inputValue()).toBe("2");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a stepper counting in quarters lands on quarters, with no float noise", async () => {
		const { page, errors } = await open("/components/stepper?label=Zoom&value=1&min=0.5&max=4&step=0.25");
		const input = page.locator(".docs-Stage-canvas .spectrum-Stepper-input");
		await input.press("ArrowUp");
		await page.waitForTimeout(250);
		expect(await input.inputValue()).toBe("1.25");
		await input.press("ArrowDown");
		await input.press("ArrowDown");
		await page.waitForTimeout(250);
		expect(await input.inputValue()).toBe("0.75");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a slider is dragged along its track and the number follows", async () => {
		const { page, errors } = await open("/components/slider?label=Volume&value=50&min=0&max=100&step=1");
		const handle = page.locator(".docs-Stage-canvas .spectrum-Slider-handle").first();
		await handle.scrollIntoViewIfNeeded();
		const box = await handle.boundingBox();
		if (!box) throw new Error("no handle");
		await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
		await page.mouse.down();
		await page.mouse.move(box.x + box.width / 2 + 60, box.y + box.height / 2, { steps: 8 });
		await page.mouse.up();
		await page.waitForTimeout(300);
		const shown = Number((await page.locator(".docs-Stage-canvas .spectrum-Slider-value").innerText()).trim());
		expect(shown).toBeGreaterThan(50);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a range slider has two handles and reads as a span", async () => {
		const { page, errors } = await open(
			"/components/slider?label=Price&range=true&value=20&secondValue=80&min=0&max=100&step=5",
		);
		expect(await page.locator(".docs-Stage-canvas .spectrum-Slider-handle").count()).toBe(2);
		expect((await page.locator(".docs-Stage-canvas .spectrum-Slider-value").innerText()).trim()).toContain("20");
		const first = page.locator(".docs-Stage-canvas .spectrum-Slider-input").first();
		await first.focus();
		await first.press("ArrowRight");
		await page.waitForTimeout(300);
		expect((await page.locator(".docs-Stage-canvas .spectrum-Slider-value").innerText()).trim()).toContain("25");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a split view's bar is dragged, and the arrows move it too", async () => {
		const { page, errors } = await open("/components/split-view?label=Panes&split=50&min=10&max=90&step=5");
		const bar = page.locator(".docs-Stage-canvas .spectrum-SplitView-splitter");
		await bar.scrollIntoViewIfNeeded();
		const box = await bar.boundingBox();
		if (!box) throw new Error("no splitter");
		await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
		await page.mouse.down();
		await page.mouse.move(box.x - 50, box.y + box.height / 2, { steps: 8 });
		await page.mouse.up();
		await page.waitForTimeout(300);
		const after = Number(await bar.getAttribute("aria-valuenow"));
		expect(after).toBeLessThan(50);
		await bar.focus();
		await bar.press("ArrowRight");
		await page.waitForTimeout(250);
		expect(Number(await bar.getAttribute("aria-valuenow"))).toBe(after + 5);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a side nav marks the page the reader is on, and pressing a row moves it", async () => {
		const { page, errors } = await open("/components/side-nav?label=Sections&value=reports");
		const current = page.locator(".docs-Stage-canvas [aria-current=page]");
		expect((await current.innerText()).trim()).toBe("Reports");
		await page.locator(".docs-Stage-canvas .spectrum-SideNav-itemLink").nth(2).click();
		await page.waitForTimeout(300);
		expect(page.url()).toContain("value=settings");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a search narrows its suggestions anywhere in a word, and the arrows take one", async () => {
		const { page, errors } = await open(
			"/components/search?label=Find&suggestions=Apple%2CApricot%2CGrape%2CPineapple%2CPear",
		);
		const input = page.locator(".docs-Stage-canvas .spectrum-Search-input");
		await input.click({ position: { x: 20, y: 10 } });
		await input.type("ap", { delay: 40 });
		await page.waitForTimeout(350);
		// matched anywhere in the word, not only at its start
		expect(await page.locator(".docs-Stage-canvas .spectrum-Search-card [role=option]").allTextContents()).toEqual([
			"Apple",
			"Apricot",
			"Grape",
			"Pineapple",
		]);
		await input.press("ArrowDown");
		await input.press("Enter");
		await page.waitForTimeout(300);
		expect(await input.inputValue()).toBe("Apricot");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a search that collects turns a pick into a chip, and the cross takes it off", async () => {
		const { page, errors } = await open(
			"/components/search?label=Find&collects=true&suggestions=Apple%2CApricot%2CGrape&tags=Pear",
		);
		const input = page.locator(".docs-Stage-canvas .spectrum-Search-input");
		await input.click({ position: { x: 20, y: 10 } });
		await input.type("gra", { delay: 40 });
		await page.waitForTimeout(350);
		await page.locator(".docs-Stage-canvas .spectrum-Search-card [role=option]", { hasText: "Grape" }).click();
		await page.waitForTimeout(350);
		expect(await page.locator(".docs-Stage-canvas .spectrum-Tag-itemLabel").allTextContents()).toEqual([
			"Pear",
			"Grape",
		]);
		// the field is emptied once the pick has become a chip
		expect(await input.inputValue()).toBe("");
		await page.locator(".docs-Stage-canvas .spectrum-Search-tag .spectrum-ClearButton").first().click();
		await page.waitForTimeout(350);
		expect(await page.locator(".docs-Stage-canvas .spectrum-Tag-itemLabel").allTextContents()).toEqual(["Grape"]);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a search that is waiting says so, rather than saying there is nothing", async () => {
		const { page, errors } = await open(
			"/components/search?label=Find&external=true&suggestionsLoading=true&open=true",
		);
		await page.waitForTimeout(400);
		expect(
			(await page.locator(".docs-Stage-canvas .spectrum-Search-card [role=option]").first().innerText()).trim(),
		).toContain("Loading");
		expect(errors).toEqual([]);
		await page.close();
	});
	test("a switch is a real switch, and a read-only one flicks back", async () => {
		const { page, errors } = await open("/components/switch?label=Wi-Fi");
		const input = page.locator(".docs-Stage-canvas .spectrum-Switch-input");
		expect(await input.getAttribute("role")).toBe("switch");
		await input.click();
		await page.waitForTimeout(250);
		expect(await input.isChecked()).toBe(true);

		const held = await open("/components/switch?label=Managed&checked=true&readOnly=true");
		const locked = held.page.locator(".docs-Stage-canvas .spectrum-Switch-input");
		expect(await locked.getAttribute("aria-readonly")).toBe("true");
		await locked.click();
		await held.page.waitForTimeout(250);
		// the flick is undone: a read-only switch shows a setting rather than changing one
		expect(await locked.isChecked()).toBe(true);
		expect(errors).toEqual([]);
		expect(held.errors).toEqual([]);
		await page.close();
		await held.page.close();
	});

	test("a text field counts down to its limit and stops at it", async () => {
		const { page, errors } = await open(
			"/components/text-field?label=Nickname&maxLength=8&showCount=true&helpText=Up+to+8+letters",
		);
		const input = page.locator(".docs-Stage-canvas .spectrum-TextField-input");
		const count = page.locator(".docs-Stage-canvas .spectrum-TextField-count");
		expect((await count.innerText()).trim()).toBe("8");
		await input.click();
		await input.type("Ada", { delay: 30 });
		await page.waitForTimeout(250);
		expect((await count.innerText()).trim()).toBe("5");
		// the field itself will not take more than it says
		await input.type("Lovelace", { delay: 20 });
		await page.waitForTimeout(250);
		expect((await input.inputValue()).length).toBe(8);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a checked field says so to a screen reader, and shows which way it went", async () => {
		const { page, errors } = await open(
			"/components/text-field?label=Email&value=nope&validation=invalid&errorText=Enter+an+email+address",
		);
		const input = page.locator(".docs-Stage-canvas .spectrum-TextField-input");
		expect(await input.getAttribute("aria-invalid")).toBe("true");
		// the error replaces the help text rather than stacking under it
		expect(await page.locator(".docs-Stage-canvas .spectrum-TextField-help").innerText()).toContain(
			"Enter an email address",
		);
		expect(await page.locator(".docs-Stage-canvas .spectrum-TextField-validationIcon").count()).toBe(1);

		const good = await open("/components/text-field?label=Email&value=ada%40example.com&validation=valid");
		expect(await good.page.locator(".docs-Stage-canvas .spectrum-TextField-input").getAttribute("aria-invalid")).toBe(
			"false",
		);
		expect(errors).toEqual([]);
		expect(good.errors).toEqual([]);
		await page.close();
		await good.page.close();
	});

	test("a text area is as tall as the rows it was asked for, and a growing one follows the writing", async () => {
		const { page, errors } = await open("/components/text-area?label=Notes&rows=4");
		const four = await page.locator(".docs-Stage-canvas .spectrum-TextArea-input").boundingBox();
		const small = await open("/components/text-area?label=Notes&rows=2");
		const two = await small.page.locator(".docs-Stage-canvas .spectrum-TextArea-input").boundingBox();
		expect(four!.height).toBeGreaterThan(two!.height);

		const grows = await open("/components/text-area?label=Message&grows=true&value=one+line");
		const area = grows.page.locator(".docs-Stage-canvas .spectrum-TextArea-input");
		const before = (await area.boundingBox())!.height;
		await area.click();
		await area.press("End");
		await area.type("\nand another\nand a third", { delay: 20 });
		await grows.page.waitForTimeout(250);
		expect((await area.boundingBox())!.height).toBeGreaterThan(before);
		expect(errors).toEqual([]);
		expect(grows.errors).toEqual([]);
		await page.close();
		await small.page.close();
		await grows.page.close();
	});

	test("a tag's cross reports what it stands for, and a plain tag has none", async () => {
		const { page, errors } = await open("/components/tag?label=Oranges&removable=true");
		expect(await page.locator(".docs-Stage-canvas .spectrum-Tag-label").innerText()).toBe("Oranges");
		expect(await page.locator(".docs-Stage-canvas .spectrum-Tag-clear").count()).toBe(1);

		const plain = await open("/components/tag?label=Oranges");
		expect(await plain.page.locator(".docs-Stage-canvas .spectrum-Tag-clear").count()).toBe(0);
		// a disabled tag's cross goes: there is nothing to be done with it
		const off = await open("/components/tag?label=Oranges&removable=true&disabled=true");
		expect(await off.page.locator(".docs-Stage-canvas .spectrum-Tag-clear").count()).toBe(0);
		expect(errors).toEqual([]);
		expect(plain.errors).toEqual([]);
		expect(off.errors).toEqual([]);
		await page.close();
		await plain.page.close();
		await off.page.close();
	});

	test("a tag group is walked with the arrow keys, and Backspace takes one away", async () => {
		const { page, errors } = await open(
			"/components/tag-group?label=Fruit&tags=Oranges%2C+Apples%2C+Pears&removable=true",
		);
		const tags = page.locator(".docs-Stage-canvas .spectrum-TagGroup .spectrum-Tag");
		expect(await tags.count()).toBe(3);
		await tags.first().focus();
		await page.keyboard.press("ArrowRight");
		await page.waitForTimeout(200);
		expect(await page.evaluate(() => document.activeElement?.textContent?.trim())).toBe("Apples");
		await page.keyboard.press("Backspace");
		await page.waitForTimeout(300);
		expect(await page.locator(".docs-Stage-canvas .spectrum-Tag-label").allTextContents()).toEqual([
			"Oranges",
			"Pears",
		]);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("picking in a tag group says what is picked, multiple at a time", async () => {
		const { page, errors } = await open(
			"/components/tag-group?label=Fruit&tags=Oranges%2C+Apples%2C+Pears&selection=multiple",
		);
		const tags = page.locator(".docs-Stage-canvas .spectrum-TagGroup .spectrum-Tag");
		await tags.nth(0).click();
		await page.waitForTimeout(200);
		await tags.nth(2).click();
		await page.waitForTimeout(250);
		expect(
			await page
				.locator(".docs-Stage-canvas .spectrum-TagGroup .spectrum-Tag")
				.evaluateAll((els) => els.map((el) => el.getAttribute("aria-selected"))),
		).toEqual(["true", "false", "true"]);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a swatch paints what it stands for and says what it is called", async () => {
		const { page, errors } = await open("/components/swatch?color=%234bcf7f&label=Celery");
		const button = page.locator(".docs-Stage-canvas .spectrum-Swatch");
		expect(await button.getAttribute("aria-label")).toBe("Celery");
		expect(
			await page
				.locator(".docs-Stage-canvas .spectrum-Swatch-fill")
				.evaluate((el) => getComputedStyle(el, "::before").backgroundColor),
		).toBe("rgb(75, 207, 127)");
		// a swatch for nothing, and one for multiple colors at once, are not colors of their own
		const none = await open("/components/swatch?nothing=true&label=No+fill");
		expect(await none.page.locator(".docs-Stage-canvas .spectrum-Swatch").getAttribute("aria-label")).toBe("None");
		const mixed = await open("/components/swatch?mixed=true");
		expect(await mixed.page.locator(".docs-Stage-canvas .spectrum-Swatch-mixed").count()).toBe(1);
		expect(errors).toEqual([]);
		expect(none.errors).toEqual([]);
		expect(mixed.errors).toEqual([]);
		await page.close();
		await none.page.close();
		await mixed.page.close();
	});

	test("a swatch group picks one color at a time, and the arrows walk it", async () => {
		const { page, errors } = await open(
			"/components/swatch-group?label=Brand&colors=%234bcf7f%2C+%230af%2C+%23f50&selected=%230af",
		);
		const swatches = page.locator(".docs-Stage-canvas .spectrum-SwatchGroup .spectrum-Swatch");
		expect(await swatches.evaluateAll((els) => els.map((el) => el.getAttribute("aria-pressed")))).toEqual([
			"false",
			"true",
			"false",
		]);
		await swatches.nth(2).click();
		await page.waitForTimeout(300);
		expect(await swatches.evaluateAll((els) => els.map((el) => el.getAttribute("aria-pressed")))).toEqual([
			"false",
			"false",
			"true",
		]);
		await swatches.first().focus();
		await page.keyboard.press("ArrowRight");
		await page.waitForTimeout(200);
		expect(await page.evaluate(() => document.activeElement?.getAttribute("aria-label"))).toBe("#0af");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a table sorts only the columns `sortable` names; the other heads are plain and not tab stops", async () => {
		const { page, errors } = await open(
			"/components/table?label=Files&columns=name%3DName%2C+size%3DSize&rows=readme.md+%7C+2+KB%0Apackage.json+%7C+1+KB%0Aindex.imba+%7C+14+KB&sortable=name",
		);
		const heads = page.locator(".docs-Stage-canvas .spectrum-Table-headCell");
		expect(await heads.evaluateAll((els) => els.map((el) => el.getAttribute("tabindex")))).toEqual(["0", null]);
		await heads.nth(1).click();
		await page.waitForTimeout(350);
		expect(await heads.evaluateAll((els) => els.map((el) => el.getAttribute("aria-sort")))).toEqual(["none", null]);
		await heads.nth(0).click();
		await page.waitForTimeout(350);
		expect(await heads.nth(0).getAttribute("aria-sort")).toBe("ascending");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a card, a tag group and a split view that can't be used take no tab stop", async () => {
		const { page, errors } = await open("/components/asset-card");
		expect(await page.locator(".docs-Stage-canvas .spectrum-AssetCard").first().getAttribute("tabindex")).toBeNull();
		await page.goto(`${base}/components/asset-card?selection=checkbox`);
		await page.waitForTimeout(350);
		expect(await page.locator(".docs-Stage-canvas .spectrum-AssetCard").first().getAttribute("tabindex")).toBe("0");
		await page.goto(`${base}/components/tag-group?tags=`);
		await page.waitForTimeout(350);
		expect(await page.locator(".docs-Stage-canvas .spectrum-TagGroup").first().getAttribute("tabindex")).toBeNull();
		await page.goto(`${base}/components/split-view?disabled=true`);
		await page.waitForTimeout(350);
		expect(
			await page.locator(".docs-Stage-canvas .spectrum-SplitView-splitter").first().getAttribute("tabindex"),
		).toBeNull();
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a table's head sorts a column, and says which way to a screen reader", async () => {
		const { page, errors } = await open(
			"/components/table?label=Files&columns=name%3DName%2C+size%3DSize&rows=readme.md+%7C+2+KB%0Apackage.json+%7C+1+KB%0Aindex.imba+%7C+14+KB&sortable=true",
		);
		const heads = page.locator(".docs-Stage-canvas .spectrum-Table-headCell");
		await heads.nth(0).click();
		await page.waitForTimeout(350);
		expect(await heads.evaluateAll((els) => els.map((el) => el.getAttribute("aria-sort")))).toEqual([
			"ascending",
			"none",
		]);
		expect(
			await page
				.locator(".docs-Stage-canvas .spectrum-Table-body .spectrum-Table-row .spectrum-Table-cell")
				.evaluateAll((els) => els.filter((_, i) => i % 2 === 0).map((el) => el.textContent?.trim())),
		).toEqual(["index.imba", "package.json", "readme.md"]);
		// a second press on the same column turns it around
		await heads.nth(0).click();
		await page.waitForTimeout(350);
		expect(await heads.nth(0).getAttribute("aria-sort")).toBe("descending");
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a table ticks every row from its head, and opens a row for its detail", async () => {
		const rows = "readme.md+%7C+2+KB%0A%3E+Written+at+the+top.%0Apackage.json+%7C+1+KB";
		const { page, errors } = await open(
			`/components/table?label=Files&columns=name%3DName%2C+size%3DSize&rows=${rows}&selection=multiple`,
		);
		await page.locator(".docs-Stage-canvas .spectrum-Table-head .spectrum-Table-check input").click();
		await page.waitForTimeout(350);
		expect(
			await page
				.locator(".docs-Stage-canvas .spectrum-Table-body .spectrum-Table-row")
				.evaluateAll((els) => els.map((el) => el.getAttribute("aria-selected"))),
		).toEqual(["true", "true"]);

		const open2 = await open(
			`/components/table?label=Files&columns=name%3DName%2C+size%3DSize&rows=${rows}&expandable=true`,
		);
		expect(await open2.page.locator(".docs-Stage-canvas .spectrum-Table-detail").count()).toBe(0);
		await open2.page.locator(".docs-Stage-canvas .spectrum-Table-open").first().click();
		await open2.page.waitForTimeout(350);
		expect(await open2.page.locator(".docs-Stage-canvas .spectrum-Table-detail").innerText()).toContain(
			"Written at the top.",
		);
		// the detail runs across the whole table, and the first column stays as narrow as before:
		// a CSS table cell can't span columns, so the words are drawn over the empty cells
		const sizes = await open2.page.evaluate(() => {
			const table = document.querySelector(".docs-Stage-canvas .spectrum-Table") as HTMLElement;
			const inner = table.querySelector(".spectrum-Table-detailInner") as HTMLElement;
			const openCell = table.querySelector(".spectrum-Table-head .spectrum-Table-openCell") as HTMLElement;
			return {
				table: table.getBoundingClientRect().width,
				inner: inner.getBoundingClientRect().width,
				openColumn: openCell.getBoundingClientRect().width,
				fills: table.querySelectorAll(".spectrum-Table-detailFill").length,
			};
		});
		expect(sizes.inner).toBeGreaterThan(sizes.table * 0.8);
		expect(sizes.inner).toBeLessThanOrEqual(sizes.table);
		expect(sizes.openColumn).toBeLessThan(80);
		expect(sizes.fills).toBe(2); // the opener's column and Size, beside the detail's own cell
		expect(errors).toEqual([]);
		expect(open2.errors).toEqual([]);
		await page.close();
		await open2.page.close();
	});

	test("a table with a sticky head scrolls its body under it", async () => {
		const rows = "a+%7C+1%0Ab+%7C+2%0Ac+%7C+3%0Ad+%7C+4%0Ae+%7C+5%0Af+%7C+6";
		const { page, errors } = await open(
			`/components/table?label=Files&columns=name%3DName%2C+size%3DSize&rows=${rows}&stickyHeader=true&maxHeight=120`,
		);
		const head = page.locator(".docs-Stage-canvas .spectrum-Table-head");
		expect(await head.evaluate((el) => getComputedStyle(el).position)).toBe("sticky");
		const before = (await head.boundingBox())!.y;
		await page.locator(".docs-Stage-canvas .spectrum-Table-scroller").evaluate((el) => {
			el.scrollTop = 80;
		});
		await page.waitForTimeout(250);
		// the head has not moved, though the rows under it have
		expect(Math.round((await head.boundingBox())!.y - before)).toBe(0);
		expect(errors).toEqual([]);
		await page.close();
	});
	test("a menu that takes multiple draws a box on every row, and the labels keep their place", async () => {
		const { page, errors } = await open("/components/combo-box?label=Country&multiple=true&values=fr");
		await page.click(".docs-Stage-canvas .spectrum-ComboBox-button");
		await page.waitForTimeout(350);
		const rows = page.locator(".docs-Stage-canvas .spectrum-Menu-item");
		// every row keeps a box, picked or not, so nothing shifts as rows are ticked
		expect(await rows.count()).toBeGreaterThan(2);
		expect(await page.locator(".docs-Stage-canvas .spectrum-Menu-item .spectrum-Menu-itemBox").count()).toBe(
			await rows.count(),
		);
		const lefts = await rows.evaluateAll((els) =>
			els.map((el) =>
				Math.round((el.querySelector(".spectrum-Menu-itemLabel") as HTMLElement).getBoundingClientRect().x),
			),
		);
		expect(new Set(lefts).size).toBe(1);
		// the ticked row's box is filled; the others are empty
		const filled = () =>
			rows.evaluateAll((els) =>
				els.map(
					(el) =>
						getComputedStyle(el.querySelector(".spectrum-Checkbox-box") as HTMLElement, "::before").backgroundColor,
				),
			);
		const before = await filled();
		expect(before.filter((c) => c !== "rgba(0, 0, 0, 0)").length).toBe(1);
		await rows.nth(2).click();
		await page.waitForTimeout(400);
		expect((await filled()).filter((c) => c !== "rgba(0, 0, 0, 0)").length).toBe(2);
		// and the tick a single-pick menu uses is not drawn as well
		expect(
			await page
				.locator(".docs-Stage-canvas .spectrum-Menu-item .spectrum-Menu-checkmark")
				.evaluateAll((els) => els.every((el) => getComputedStyle(el).display === "none")),
		).toBe(true);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a menu that takes single still ticks, with no box", async () => {
		const { page, errors } = await open("/components/combo-box?label=Country&value=fr");
		await page.click(".docs-Stage-canvas .spectrum-ComboBox-button");
		await page.waitForTimeout(350);
		expect(
			await page
				.locator(".docs-Stage-canvas .spectrum-Menu-item .spectrum-Menu-itemBox")
				.evaluateAll((els) => els.every((el) => getComputedStyle(el).display === "none")),
		).toBe(true);
		expect(
			await page.locator(".docs-Stage-canvas .spectrum-Menu-item.is-selected .spectrum-Menu-checkmark").count(),
		).toBe(1);
		expect(errors).toEqual([]);
		await page.close();
	});
	test("a carousel set to continuous motion drifts, and stops while somebody is reading it", async () => {
		const { page, errors } = await open(
			"/components/carousel?label=Logos&autoplay=true&motion=continuous&perView=3&arrows=false&dots=false",
		);
		const track = page.locator(".docs-Stage-canvas .spectrum-Carousel-track");
		const at = () => track.evaluate((el) => Math.round(el.scrollLeft));
		// the slides are repeated so the wrap cannot be seen, and the copies are not slides
		expect(await page.locator(".docs-Stage-canvas [data-carousel-copy]").count()).toBe(
			await track.evaluate((el) => el.querySelectorAll(":scope > *:not([data-carousel-copy])").length),
		);
		expect(
			await page
				.locator(".docs-Stage-canvas [data-carousel-copy]")
				.evaluateAll((els) => els.every((el) => el.getAttribute("aria-hidden") === "true")),
		).toBe(true);
		// snapping is off while it moves, or the browser would pull it back every few pixels
		expect(await track.evaluate((el) => getComputedStyle(el).scrollSnapType)).toBe("none");
		const start = await at();
		await page.waitForTimeout(1000);
		const moved = (await at()) - start;
		expect(moved).toBeGreaterThan(10);
		// the pointer over it holds it still, and taking the pointer away sets it going again
		await track.hover();
		await page.waitForTimeout(250);
		const held = await at();
		await page.waitForTimeout(600);
		expect(await at()).toBe(held);
		await page.mouse.move(0, 0);
		await page.waitForTimeout(700);
		expect(await at()).toBeGreaterThan(held);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a carousel told how long a step takes eases over that time", async () => {
		const { page, errors } = await open("/components/carousel?label=Rooms&speed=1200&loop=true");
		const track = page.locator(".docs-Stage-canvas .spectrum-Carousel-track");
		const at = () => track.evaluate((el) => Math.round(el.scrollLeft));
		expect(await at()).toBe(0);
		await page.click(".docs-Stage-canvas .spectrum-Carousel-arrow--next");
		await page.waitForTimeout(300);
		// part way, not there yet: the browser's own smooth scroll would have finished by now
		const part = await at();
		expect(part).toBeGreaterThan(0);
		await page.waitForTimeout(1300);
		const settled = await at();
		expect(settled).toBeGreaterThan(part);
		// and it lands on the slide, with snapping back on afterwards
		expect(await track.evaluate((el) => el.classList.contains("spectrum-Carousel-track--stepping"))).toBe(false);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("a carousel left as it comes still hands its steps to the browser", async () => {
		const { page, errors } = await open("/components/carousel?label=Rooms");
		const track = page.locator(".docs-Stage-canvas .spectrum-Carousel-track");
		expect(await track.evaluate((el) => getComputedStyle(el).scrollSnapType)).toBe("x mandatory");
		expect(await track.evaluate((el) => getComputedStyle(el).scrollBehavior)).toBe("smooth");
		expect(await page.locator(".docs-Stage-canvas [data-carousel-copy]").count()).toBe(0);
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("the stage tools", () => {
	// Both toggles are on the app store rather than the page, so they outlive navigation. That is
	// the one behaviour here no unit test can show: it needs a real router and two real pages.
	test("outline survives a page change and a reload clears it", async () => {
		const { page, errors } = await open("/components/button");
		const outline = page.locator(".docs-Stage-tool").first();
		const outlined = page.locator(".docs-Stage-canvas--outlined");
		await outline.click();
		// waits rather than a bare count: the click returns before Imba has committed, and a count
		// read in that gap reports the state the page was in a moment ago
		await outlined.waitFor({ state: "attached" });

		// Away to another component, through the router rather than a reload.
		//
		// Waiting for the new page's own heading first, and only then for its stage: during the
		// change both pages are briefly in the document, so a bare wait for the outlined canvas
		// matches the one being replaced and the assertion after it runs against an empty page.
		await page.locator('.docs-Site-nav a[href="/components/checkbox"]').first().click();
		await page.waitForURL(`${base}/components/checkbox`);
		await page.locator("h1", { hasText: "Checkbox" }).waitFor();
		await page.locator(".docs-Stage-canvas").waitFor();
		await outlined.waitFor({ state: "attached" });

		// a reload is deliberately a clean slate: the slice is not in STORAGE_KEYS
		await page.reload();
		await page.locator(".docs-Stage-canvas").waitFor();
		await outlined.waitFor({ state: "detached" });
		expect(errors).toEqual([]);
		await page.close();
	});

	// The walk that marks components cannot be a stylesheet — the build hash in a tag name changes
	// every build — so this asserts the walk ran and picked the right elements out: a Button's own
	// root marked, its internal `<self>` roots and the docs' preview wrapper not.
	test("outline picks out simba's components and not their parts", async () => {
		const { page, errors } = await open("/components/button");
		await page.locator(".docs-Stage-tool").first().click();
		// the walk runs after the render the click causes, so wait for its result rather than
		// reading a count in the gap between the two
		await page.locator(".docs-Stage-canvas .is-component").first().waitFor();
		const marked = await page
			.locator(".docs-Stage-canvas .is-component")
			.evaluateAll((els) => els.map((el) => el.tagName.toLowerCase()));
		expect(marked.length).toBeGreaterThan(0);
		// every marked element is a component root, never a part or the preview wrapper
		const stems = marked.map((tag) => tag.split("-").slice(0, -2).join("-"));
		expect(stems.every((stem) => docs.some((d: DocSpec) => d.id === stem))).toBe(true);
		expect(stems.some((stem) => stem.endsWith("-preview"))).toBe(false);
		expect(errors).toEqual([]);
		await page.close();
	});

	// The overlay has to be a sibling of the canvas: the canvas can carry `filter: url(…)` for the
	// vision simulator, and a filter both recolours its descendants and becomes their containing
	// block. Putting the overlay inside is the obvious thing to do and only fails once a filter is
	// on, which is exactly the kind of bug a test should hold down.
	test("measure draws a box model outside the filtered canvas", async () => {
		const { page, errors } = await open("/components/button");
		await page.locator(".docs-Stage-tool").nth(1).click();
		await page.locator(".docs-Stage-canvas .spectrum-Button").first().hover();
		await page.waitForSelector(".docs-Stage-overlay");

		const where = await page.locator(".docs-Stage-overlay").evaluate((el) => ({
			insideCanvas: !!el.closest(".docs-Stage-canvas"),
			insideStage: !!el.closest(".docs-Stage"),
		}));
		expect(where).toEqual({ insideCanvas: false, insideStage: true });

		// the four rings, and a chip that names what is under the cursor
		expect(await page.locator(".docs-Measure--border").count()).toBe(1);
		expect(await page.locator(".docs-Measure--content").count()).toBe(1);
		expect((await page.locator(".docs-Measure-size").textContent())?.trim()).toMatch(/^\d+ × \d+$/);
		expect(errors).toEqual([]);
		await page.close();
	});

	// A live preview under a `pointer-events: none` overlay: the reader must still be able to use
	// the component they are measuring, which is Storybook's behaviour too.
	test("the overlay does not swallow the pointer", async () => {
		const { page, errors } = await open("/components/button");
		await page.locator(".docs-Stage-tool").nth(1).click();
		const button = page.locator(".docs-Stage-canvas .spectrum-Button").first();
		await button.hover();
		await page.waitForSelector(".docs-Stage-overlay");
		// the click lands on the button, not on the overlay above it
		await button.click();
		expect(errors).toEqual([]);
		await page.close();
	});

	// `o` and `m` share a page with Monaco, the options form and the mods filter, so the guard is
	// the part worth testing: a letter typed into a field must not reach the stage.
	test("the keys work, and not while something is being typed in", async () => {
		const { page, errors } = await open("/components/button");
		const outlined = page.locator(".docs-Stage-canvas--outlined");
		await page.keyboard.press("o");
		// waits rather than a bare count: the keystroke returns before Imba has committed, and a
		// count read in that gap reports the state the page was in a moment ago
		await outlined.waitFor({ state: "attached" });
		await page.keyboard.press("o");
		await outlined.waitFor({ state: "detached" });

		// into the mods filter, which is a plain input on the page
		await page.locator('.docs-DocTab:has-text("Mods")').click();
		const filter = page.locator(".docs-ModsPanel input").first();
		await filter.click();
		// real keystrokes, not `fill`: `fill` sets the value without a keydown, which is exactly
		// the event the guard exists to ignore, so it would pass whether the guard worked or not
		await filter.pressSequentially("model");
		expect(await filter.inputValue()).toBe("model");
		expect(await outlined.count()).toBe(0);
		expect(errors).toEqual([]);
		await page.close();
	});

	// Measure is hover-only and nothing persists, so leaving the stage leaves nothing drawn.
	test("the overlay goes when the cursor leaves the stage", async () => {
		const { page, errors } = await open("/components/button");
		await page.locator(".docs-Stage-tool").nth(1).click();
		await page.locator(".docs-Stage-canvas .spectrum-Button").first().hover();
		await page.waitForSelector(".docs-Stage-overlay");
		await page.locator(".docs-DocPage-header h1").hover();
		await page.waitForSelector(".docs-Stage-overlay", { state: "detached" });
		expect(errors).toEqual([]);
		await page.close();
	});
});

describe("the text studio", () => {
	// The one thing no unit test shows: that the tab exists, the table renders against the real
	// English file, and an edit made in it reaches both the store and what the page displays.
	test("an edit is made, exported, and taken back", async () => {
		const { page, errors } = await open("/theme");
		await page.locator('[role="tab"]', { hasText: "Text" }).click();
		await page.waitForSelector(".docs-TextRow");

		// narrow to one row so the assertions are about a known key. Waiting for the count to
		// settle rather than reading it straight after the fill: the filter is a re-render, and a
		// count read in that gap is the unfiltered table.
		await page.locator(".docs-TextStudio-search input").fill("colorListType");
		const narrowed = await waitForCondition(async () => (await page.locator(".docs-TextRow").count()) === 1);
		expect({ narrowed, rows: await page.locator(".docs-TextRow").count() }).toEqual({ narrowed: true, rows: 1 });

		await page.locator(".docs-TextRow-field input").first().fill("Comma-separated CSS colours");
		await page.waitForSelector(".docs-TextRow.is-edited");

		// the export is the fragment, with the edit nested under its own key
		const out = await page.locator(".docs-TextStudio-out").textContent();
		expect(out).toContain('// 1 edit for "en"');
		expect(out).toContain('colorListType: "Comma-separated CSS colours",');
		// an edit to English is not stale against itself
		expect(out).not.toContain("since changed");

		// and it is kept, under the language slice's own key
		const saved = await page.evaluate(() => localStorage.getItem("docs-app-i18n"));
		expect(saved).toContain("Comma-separated CSS colours");

		// taking it back removes the record and puts the shipped word back on the page
		await page.locator(".docs-TextRow-revert").first().click();
		await page.waitForSelector(".docs-TextRow.is-edited", { state: "detached" });
		expect(await page.locator(".docs-TextStudio-out").textContent()).toContain('// 0 edits for "en"');
		expect(await page.locator(".docs-TextRow-field input").first().inputValue()).not.toBe(
			"Comma-separated CSS colours",
		);
		expect(errors).toEqual([]);
		await page.close();
	});

	// A production build does not record which keys a page used — that is a write on every `t()` —
	// so the studio has to say so and list everything, rather than showing an empty table.
	test("it lists every key when nothing was recorded", async () => {
		const { page, errors } = await open("/theme");
		await page.locator('[role="tab"]', { hasText: "Text" }).click();
		await page.waitForSelector(".docs-TextRow");
		expect(await page.locator(".docs-TextRow").count()).toBeGreaterThan(0);
		const help = await page.locator(".docs-TextStudio .docs-Help").allTextContents();
		expect(help.some((line) => line.includes("development build"))).toBe(true);
		// and with no recording there is no scope to choose between
		expect(await page.locator(".docs-TextStudio-scope").count()).toBe(0);
		expect(errors).toEqual([]);
		await page.close();
	});
});
