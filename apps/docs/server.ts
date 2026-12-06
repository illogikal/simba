/**
 * Docs server.
 *
 *   /assets/*            built client (tools/build.ts → public/assets)
 *   /icons/<Name>.svg    Spectrum workflow icons (20px) from @adobe/spectrum-css-workflow-icons
 *   /icons/index.json    names of all icons
 *   /__dev               (development) server-sent events with the current build id
 *   anything else        public/index.html (the Imba router handles the path)
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, normalize, resolve, sep } from "node:path";

const root = import.meta.dir;
const publicDir = resolve(root, "public");
const iconDir = resolve(root, "node_modules/@adobe/spectrum-css-workflow-icons/dist/assets/svg");
const buildIdFile = join(publicDir, "assets", "build-id");
const dev = process.env.NODE_ENV !== "production";
const port = Number(process.env.PORT || 4444);

const ICON_PATTERN = /^S2_Icon_([A-Za-z0-9]+)_20_N\.svg$/;
const iconNames = existsSync(iconDir)
	? readdirSync(iconDir)
			.map((file) => ICON_PATTERN.exec(file)?.[1])
			.filter((name): name is string => !!name)
			.sort()
	: [];

/** Resolves `rel` inside `base`, or null if it would leave it. */
function inside(base: string, rel: string): string | null {
	const target = normalize(join(base, rel));
	return target === base || target.startsWith(base + sep) ? target : null;
}

function buildId(): string {
	try {
		return readFileSync(buildIdFile, "utf8").trim();
	} catch {
		return "";
	}
}

function devEvents(req: Request): Response {
	let timer: Timer | undefined;
	const stream = new ReadableStream({
		start(controller) {
			const encoder = new TextEncoder();
			let last = "";
			const tick = () => {
				const id = buildId();
				if (id && id !== last) {
					last = id;
					controller.enqueue(encoder.encode(`data: ${id}\n\n`));
				}
			};
			tick();
			timer = setInterval(tick, 400);
			req.signal.addEventListener("abort", () => {
				clearInterval(timer);
				controller.close();
			});
		},
		cancel() {
			clearInterval(timer);
		},
	});
	return new Response(stream, {
		headers: { "content-type": "text/event-stream", "cache-control": "no-cache", connection: "keep-alive" },
	});
}

const indexHtml = () => Bun.file(join(publicDir, "index.html"));

export const server = Bun.serve({
	port,
	idleTimeout: 0,
	fetch(req) {
		const { pathname } = new URL(req.url);

		if (pathname === "/__dev") return dev ? devEvents(req) : new Response("Not found", { status: 404 });

		if (pathname === "/icons/index.json") return Response.json(iconNames);

		const icon = /^\/icons\/([A-Za-z0-9]+)\.svg$/.exec(pathname);
		if (icon) {
			const file = join(iconDir, `S2_Icon_${icon[1]}_20_N.svg`);
			if (!existsSync(file)) return new Response("Unknown icon", { status: 404 });
			return new Response(Bun.file(file), {
				headers: { "content-type": "image/svg+xml", "cache-control": "public, max-age=86400" },
			});
		}

		if (pathname.startsWith("/assets/")) {
			let decoded: string;
			try {
				decoded = decodeURIComponent(pathname);
			} catch {
				return new Response("Bad request", { status: 400 });
			}
			const file = inside(publicDir, decoded);
			if (!file || !existsSync(file) || !statSync(file).isFile()) return new Response("Not found", { status: 404 });
			return new Response(Bun.file(file), {
				headers: { "cache-control": dev ? "no-cache" : "public, max-age=3600" },
			});
		}

		return new Response(indexHtml(), { headers: { "content-type": "text/html; charset=utf-8" } });
	},
});

console.log(`imba-spectrum-next docs → http://localhost:${server.port}`);
