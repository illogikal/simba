/**
 * simba/icon-cache: the read-through copy of the icon sets a site keeps on its own server.
 * Nothing here goes to the network: the CDN is a fake fetch that counts what it is asked.
 */
import { afterAll, describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { iconCache } from "../src/lib/icon-cache";
import { ICON_SETS, iconSetNames } from "../src/lib/icon-sets";

const dirs: string[] = [];
afterAll(() => {
	for (const d of dirs) rmSync(d, { recursive: true, force: true });
});

function setup(answer: (url: string) => Response | Promise<Response>) {
	const dir = mkdtempSync(join(tmpdir(), "simba-icons-"));
	dirs.push(dir);
	const asked: string[] = [];
	const handler = iconCache({
		dir,
		fetch: (async (input: string | URL | Request) => {
			const url = String(input instanceof Request ? input.url : input);
			asked.push(url);
			return answer(url);
		}) as typeof fetch,
	});
	return { dir, asked, handler };
}

const SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M0 0h24v24"/></svg>';

describe("the icon cache", () => {
	test("the first request fetches from the CDN and keeps a copy; the second is served from it", async () => {
		const { dir, asked, handler } = setup(() => new Response(SVG));
		const first = await handler("http://site/icon-sets/tabler/outline/rocket.svg");
		expect(first?.status).toBe(200);
		expect(first?.headers.get("content-type")).toBe("image/svg+xml");
		expect(await first?.text()).toBe(SVG);
		expect(asked).toEqual(["https://cdn.jsdelivr.net/npm/@tabler/icons@3.62.0/icons/outline/rocket.svg"]);
		expect(readFileSync(join(dir, "tabler/outline/rocket.svg"), "utf8")).toBe(SVG);
		const second = await handler("http://site/icon-sets/tabler/outline/rocket.svg");
		expect(await second?.text()).toBe(SVG);
		expect(asked.length).toBe(1);
	});

	test("many visitors asking at once make one fetch", async () => {
		const { asked, handler } = setup(async () => {
			await new Promise((r) => setTimeout(r, 20));
			return new Response(SVG);
		});
		const all = await Promise.all(Array.from({ length: 5 }, () => handler("/icon-sets/lucide/rocket.svg")));
		expect(all.every((r) => r?.status === 200)).toBe(true);
		expect(asked.length).toBe(1);
	});

	test("paths outside its prefix are left to the rest of the server", async () => {
		const { handler } = setup(() => new Response(SVG));
		expect(await handler("/somewhere/else.svg")).toBeNull();
		expect(await handler("/icon-setsx/lucide/rocket.svg")).toBeNull();
	});

	test("nothing but a set's own SVGs: unknown sets, odd names and climbing out are refused unasked", async () => {
		const { asked, handler } = setup(() => new Response(SVG));
		expect((await handler("/icon-sets/nope/rocket.svg"))?.status).toBe(404);
		// the URL itself climbs out first, so this one isn't the cache's to answer at all
		expect(await handler("/icon-sets/lucide/../../etc/passwd.svg")).toBeNull();
		expect((await handler("/icon-sets/lucide/%2e%2e/x.svg"))?.status).toBe(404);
		expect((await handler("/icon-sets/lucide/rocket.js"))?.status).toBe(404);
		expect((await handler("/icon-sets/lucide/rock et.svg"))?.status).toBe(404);
		expect(asked).toEqual([]);
	});

	test("a missing icon or an answer that isn't a drawing is not kept", async () => {
		const { dir, handler } = setup((url) =>
			url.includes("gone") ? new Response("no", { status: 404 }) : new Response("<html>error</html>"),
		);
		expect((await handler("/icon-sets/lucide/gone.svg"))?.status).toBe(404);
		expect((await handler("/icon-sets/lucide/odd.svg"))?.status).toBe(404);
		expect(() => readFileSync(join(dir, "lucide/odd.svg"))).toThrow();
	});

	test("a set's names come from jsDelivr's listing once, named the way its pack reads them", async () => {
		const { asked, handler } = setup(() =>
			Response.json({
				files: [
					{ name: "/icons/outline/rocket.svg" },
					{ name: "/icons/filled/rocket.svg" },
					{ name: "/icons/outline/bell.svg" },
					{ name: "/package.json" },
				],
			}),
		);
		const res = await handler("/icon-sets/tabler/index.json");
		expect(await res?.json()).toEqual(["bell", "rocket", "rocket-filled"]);
		await handler("/icon-sets/tabler/index.json");
		expect(asked).toEqual(["https://data.jsdelivr.com/v1/packages/npm/@tabler/icons@3.62.0?structure=flat"]);
	});

	test("names: Tabler's solid icons end in -filled; the other sets are their files' names", () => {
		expect(iconSetNames(ICON_SETS.tabler, ["outline/a.svg", "filled/a.svg"])).toEqual(["a", "a-filled"]);
		expect(iconSetNames(ICON_SETS.phosphor, ["bold/rocket-bold.svg", "regular/rocket.svg"])).toEqual([
			"rocket",
			"rocket-bold",
		]);
		expect(iconSetNames(ICON_SETS.flags, ["gb.svg", "sh-ac.svg"])).toEqual(["gb", "sh-ac"]);
	});
});
