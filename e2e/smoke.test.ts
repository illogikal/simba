/**
 * Browser smoke test of the built docs site: `bun run build && bun run e2e`.
 * Needs Chromium once: `bunx playwright install chromium`.
 *
 * Opens every page and every component page in Chromium, fails on any page error or console
 * error, checks that the code editor highlights Imba, and that a Button with an internal href navigates through the router without
 * reloading the page while external links keep their href.
 */
import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { resolve } from "node:path";
import { type Browser, chromium, type Page } from "playwright";
import { docs } from "../apps/docs/src/docs/registry";

const PORT = 4499;
const base = `http://localhost:${PORT}`;
let server: ReturnType<typeof Bun.spawn>;
let browser: Browser;

beforeAll(async () => {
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
	browser = await chromium.launch();
});

afterAll(async () => {
	await browser?.close();
	server?.kill();
});

/** Opens `path` and collects page errors and console errors until the test ends. */
async function open(path: string): Promise<{ page: Page; errors: string[] }> {
	const page = await browser.newPage();
	const errors: string[] = [];
	page.on("pageerror", (e) => errors.push(e.message));
	page.on("console", (m) => {
		if (m.type() === "error") errors.push(m.text());
	});
	await page.goto(base + path);
	await page.waitForLoadState("networkidle");
	return { page, errors };
}

const pages = ["/get-started", "/preview", "/variables", "/colors", ...docs.map((d) => `/components/${d.id}`)];

describe("docs site", () => {
	for (const path of pages) {
		test(`${path} renders without errors`, async () => {
			const { page, errors } = await open(path);
			expect(await page.locator("app-root").count()).toBe(1);
			expect(errors).toEqual([]);
			await page.close();
		});
	}

	test("a Button with an internal href navigates without reloading", async () => {
		const { page, errors } = await open("/components/button?href=/get-started");
		await page.evaluate(() => {
			(window as any).__sameDocument = true;
		});
		await page.locator(".isn-Button a.spectrum-Button").first().click();
		await page.waitForURL(`${base}/get-started`);
		expect(await page.evaluate(() => (window as any).__sameDocument)).toBe(true);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("the code editor highlights Imba (the grammar from the imba package)", async () => {
		const { page, errors } = await open("/components/button?icon=Edit");
		await page.getByRole("tab", { name: "Code" }).click();
		// keywords, tags, strings and plain text each get a colour class (mtk<n>); Monaco
		// tokenizes after it renders, so wait for at least 3 of them
		const colours = await page.waitForFunction(
			() => {
				const spans = document.querySelectorAll(".monaco-editor .view-lines span[class*='mtk']");
				const found = new Set([...spans].flatMap((s) => s.className.match(/mtk\d+/g) ?? []));
				return found.size >= 3 && found.size;
			},
			undefined,
			{ timeout: 15000 },
		);
		expect(await colours.jsonValue()).toBeGreaterThanOrEqual(3);
		expect(errors).toEqual([]);
		await page.close();
	});

	test("external and mailto: Buttons keep their href", async () => {
		for (const href of ["https://example.com/", "mailto:a@b.test"]) {
			const { page } = await open(`/components/button?href=${encodeURIComponent(href)}`);
			const link = page.locator(".isn-Button a.spectrum-Button").first();
			expect(await link.getAttribute("href")).toBe(href);
			expect(await link.getAttribute("class")).toContain("external");
			await page.close();
		}
	});
});
