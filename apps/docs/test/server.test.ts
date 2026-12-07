import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

let base = "";
let stop: () => void = () => {};

beforeAll(async () => {
	process.env.PORT = "0";
	const { server } = await import("../server");
	base = `http://localhost:${server.port}`;
	stop = () => server.stop(true);
});

afterAll(() => stop());

describe("server", () => {
	test("serves the page for app routes", async () => {
		const res = await fetch(`${base}/components/button`);
		expect(res.headers.get("content-type")).toContain("text/html");
		expect(res.headers.get("cache-control")).toBe("no-cache");
		expect(await res.text()).toMatch(/<script type="module" src="\/assets\/app(-\w+)?\.js">/);
	});

	test("serves workflow icons by name", async () => {
		const res = await fetch(`${base}/icons/Edit.svg`);
		expect(res.status).toBe(200);
		expect(res.headers.get("content-type")).toBe("image/svg+xml");
		expect(await res.text()).toContain("<svg");
		expect((await fetch(`${base}/icons/NotAnIcon.svg`)).status).toBe(404);
	});

	test("lists icon names", async () => {
		const names = (await (await fetch(`${base}/icons/index.json`)).json()) as string[];
		expect(names).toContain("Delete");
		expect(names.length).toBeGreaterThan(300);
	});

	test("does not serve files outside public/", async () => {
		const res = await fetch(`${base}/assets/..%2f..%2fserver.ts`);
		expect(res.status).toBe(404);
	});

	test("answers a malformed asset URL with 400, not a crash", async () => {
		expect((await fetch(`${base}/assets/%E0%A4%A`)).status).toBe(400);
	});
});

describe("page and asset names", () => {
	test("the page gets the built, hashed names and the manifest", async () => {
		const { pageHtml } = await import("../server");
		const template = readFileSync(join(import.meta.dir, "../public/index.html"), "utf8");
		const manifest = { js: "/assets/app-abc.js", css: "/assets/app-def.css", monaco: "/assets/monaco-xyz/" };
		const html = pageHtml(template, manifest);
		expect(html).toContain('<link rel="stylesheet" href="/assets/app-def.css" />');
		expect(html).toContain('<script type="module" src="/assets/app-abc.js"></script>');
		expect(html).toContain(`globalThis.__ASSETS__ = ${JSON.stringify(manifest)}`);
		expect(html).not.toContain("/assets/app.js");
		expect(pageHtml(template, null)).toBe(template); // nothing built yet
	});
});
