import { afterAll, beforeAll, describe, expect, test } from "bun:test";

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
		expect(await res.text()).toContain('<script type="module" src="/assets/app.js">');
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
