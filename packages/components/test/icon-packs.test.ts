import { describe, expect, test } from "bun:test";
import { loadIcon, loadIconNames, setIconBaseUrl } from "../src/components/icon/icon-loader";
import {
	defaultIconPack,
	getIconPack,
	iconPacks,
	inlineIconPack,
	isIconName,
	registerIconPack,
	setDefaultIconPack,
	splitIconName,
	spriteIconPack,
	symbolIconPack,
	unregisterIconPack,
	urlIconPack,
} from "../src/lib/icon-packs";

const SVG = '<svg viewBox="0 0 10 10"><path d="M1 1L9 9" fill="#f00"/></svg>';

/** A fetch that answers from a map of URL to body, and counts what was asked for. */
function fakeFetch(files: Record<string, string>) {
	const asked: string[] = [];
	const previous = globalThis.fetch;
	globalThis.fetch = (async (url: string) => {
		asked.push(String(url));
		const body = files[String(url)];
		return {
			ok: body !== undefined,
			text: async () => body ?? "",
			json: async () => JSON.parse(body ?? "null"),
		} as Response;
	}) as typeof fetch;
	return { asked, restore: () => (globalThis.fetch = previous) };
}

describe("icon names", () => {
	test("a name may say which pack it comes from", () => {
		expect(splitIconName("acme:Rocket")).toEqual({ pack: "acme", icon: "Rocket" });
		// no prefix: whichever pack unprefixed names go to
		expect(splitIconName("Rocket")).toEqual({ pack: defaultIconPack(), icon: "Rocket" });
	});

	test("names take the characters a file name needs, and nothing that could escape one", () => {
		expect(isIconName("Rocket")).toBe(true);
		expect(isIconName("acme:rocket_2-ship")).toBe(true);
		expect(isIconName("../secrets")).toBe(false);
		expect(isIconName("a/b")).toBe(false);
		expect(isIconName(42)).toBe(false);
	});
});

describe("an inline pack", () => {
	test("draws from what is compiled in, with no request at all", async () => {
		const { asked, restore } = fakeFetch({});
		registerIconPack(inlineIconPack({ name: "brand", icons: { Logo: SVG } }));
		const icon = await loadIcon("brand:Logo");
		expect(icon?.viewBox).toBe("0 0 10 10");
		// the colour is dropped, so the icon follows the text it sits in
		expect(icon?.body).toBe('<path d="M1 1L9 9"/>');
		expect(asked).toEqual([]);
		expect(await loadIconNames("brand")).toEqual(["Logo"]);
		unregisterIconPack("brand");
		restore();
	});

	test("a name the pack hasn't got comes back as nothing, not as a throw", async () => {
		registerIconPack(inlineIconPack({ name: "brand", icons: { Logo: SVG } }));
		expect(await loadIcon("brand:Missing")).toBe(null);
		unregisterIconPack("brand");
	});
});

describe("a url pack", () => {
	test("fetches one file per icon and keeps it", async () => {
		const { asked, restore } = fakeFetch({ "https://icons.test/Rocket.svg": SVG });
		registerIconPack(urlIconPack({ name: "acme", baseUrl: "https://icons.test/" }));
		expect((await loadIcon("acme:Rocket"))?.viewBox).toBe("0 0 10 10");
		await loadIcon("acme:Rocket");
		// asked for once, however many times it is drawn
		expect(asked).toEqual(["https://icons.test/Rocket.svg"]);
		unregisterIconPack("acme");
		restore();
	});

	test("a set drawn at more than one size is asked for the nearest one that fits", async () => {
		const { asked, restore } = fakeFetch({
			"https://icons.test/18/Rocket.svg": SVG,
			"https://icons.test/24/Rocket.svg": SVG,
		});
		registerIconPack(urlIconPack({ name: "acme", baseUrl: "https://icons.test", sizes: [18, 24] }));
		await loadIcon("acme:Rocket", 14);
		await loadIcon("acme:Rocket", 24);
		await loadIcon("acme:Rocket", 32);
		// bigger than the set goes takes its biggest, which is already in hand: two requests
		expect(asked).toEqual(["https://icons.test/18/Rocket.svg", "https://icons.test/24/Rocket.svg"]);
		unregisterIconPack("acme");
		restore();
	});

	test("a pack says where its own files sit when the shape is its own", async () => {
		const { asked, restore } = fakeFetch({ "https://icons.test/svg/rocket-20.svg": SVG });
		registerIconPack(
			urlIconPack({
				name: "acme",
				baseUrl: "https://icons.test",
				file: (icon, size) => `svg/${icon.toLowerCase()}-${size || 20}.svg`,
			}),
		);
		expect(await loadIcon("acme:Rocket", 20)).not.toBe(null);
		expect(asked).toEqual(["https://icons.test/svg/rocket-20.svg"]);
		unregisterIconPack("acme");
		restore();
	});
});

describe("a sprite pack", () => {
	test("reads one file of symbols by name", async () => {
		const sprite = `<svg><symbol id="icon-Rocket" viewBox="0 0 8 8"><path d="M0 0"/></symbol>
			<symbol id="icon-Moon" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3"/></symbol></svg>`;
		const { asked, restore } = fakeFetch({ "https://icons.test/sprite.svg": sprite });
		registerIconPack(spriteIconPack({ name: "sheet", url: "https://icons.test/sprite.svg", prefix: "icon-" }));
		expect((await loadIcon("sheet:Moon"))?.body).toBe('<circle cx="4" cy="4" r="3"/>');
		expect(await loadIconNames("sheet")).toEqual(["Rocket", "Moon"]);
		// one request for the lot, however many icons are drawn from it
		expect(asked).toEqual(["https://icons.test/sprite.svg"]);
		unregisterIconPack("sheet");
		restore();
	});

	test("reads a bundle of drawings as JSON", async () => {
		const { asked, restore } = fakeFetch({ "https://icons.test/icons.json": JSON.stringify({ Rocket: SVG }) });
		registerIconPack(spriteIconPack({ name: "sheet", url: "https://icons.test/icons.json" }));
		expect((await loadIcon("sheet:Rocket"))?.viewBox).toBe("0 0 10 10");
		expect(asked.length).toBe(1);
		unregisterIconPack("sheet");
		restore();
	});
});

describe("a symbol pack", () => {
	test("draws the symbols a page has already inlined", async () => {
		const symbol = {
			id: "icon-Rocket",
			innerHTML: '<path d="M2 2"/>',
			getAttribute: (name: string) => (name === "viewBox" ? "0 0 6 6" : null),
		};
		const previous = globalThis.document;
		// a page with one symbol in it is all this needs
		globalThis.document = {
			getElementById: (id: string) => (id === "icon-Rocket" ? symbol : null),
			querySelectorAll: () => [symbol],
		} as unknown as Document;
		registerIconPack(symbolIconPack({ name: "page", prefix: "icon-" }));
		const icon = await loadIcon("page:Rocket");
		expect(icon).toEqual({ viewBox: "0 0 6 6", body: '<path d="M2 2"/>' });
		expect(await loadIconNames("page")).toEqual(["Rocket"]);
		unregisterIconPack("page");
		globalThis.document = previous;
	});
});

describe("the packs a library starts with", () => {
	test("Spectrum's own pack is there, and is where unprefixed names go", () => {
		expect(iconPacks()).toContain("spectrum");
		expect(defaultIconPack()).toBe("spectrum");
		expect(getIconPack("spectrum")).not.toBe(null);
	});

	test("setIconBaseUrl moves that pack without touching the others", async () => {
		const { asked, restore } = fakeFetch({ "https://cdn.test/icons/Edit.svg": SVG });
		setIconBaseUrl("https://cdn.test/icons/");
		expect(await loadIcon("Edit")).not.toBe(null);
		expect(asked).toEqual(["https://cdn.test/icons/Edit.svg"]);
		setIconBaseUrl("/icons");
		restore();
	});

	test("an app can send unprefixed names to its own pack instead", async () => {
		const { restore } = fakeFetch({});
		registerIconPack(inlineIconPack({ name: "brand", icons: { Logo: SVG } }));
		setDefaultIconPack("brand");
		expect(await loadIcon("Logo")).not.toBe(null);
		setDefaultIconPack("spectrum");
		unregisterIconPack("brand");
		restore();
	});

	test("a name from a pack that was never registered draws nothing", async () => {
		expect(await loadIcon("nowhere:Rocket")).toBe(null);
	});
});
