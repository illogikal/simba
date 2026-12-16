/**
 * Docs server.
 *
 *   /sounds/*            the audio player's example sound, kept in public/sounds
 *   /images/*            example pictures the docs use (the coach mark's), kept in public/images
 *   /assets/*            built client (tools/build.ts → public/assets). Hashed names (app-<hash>.js,
 *                        chunks/, monaco-<hash>/) are cached for a year; anything else is revalidated.
 *   /icons/<Name>.svg    Spectrum workflow icons (20px) from @adobe/spectrum-css-workflow-icons
 *   /icons/index.json    names of all icons
 *   /__dev               (development) server-sent events with the current build id
 *   anything else        public/index.html with the current asset names from
 *                        public/assets/manifest.json (the Imba router handles the path)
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

/** Asset names of the current build, written by tools/build.ts to public/assets/manifest.json. */
export interface Manifest {
	/** "/assets/app-<hash>.js" */
	js: string;
	/** "/assets/app-<hash>.css" */
	css: string;
	/** "/assets/monaco-<hash>/" (with the trailing slash), or "" before Monaco is built */
	monaco: string;
}

/**
 * The page: index.html with `/assets/app.js` and `/assets/app.css` replaced by the built,
 * hashed names, and the manifest handed to the app (`globalThis.__ASSETS__`, for Monaco).
 * Without a manifest (nothing built yet) the template is returned as it is.
 */
export function pageHtml(template: string, manifest: Manifest | null): string {
	if (!manifest?.js) return template;
	return template
		.replace('href="/assets/app.css"', `href="${manifest.css}"`)
		.replace(
			'<script type="module" src="/assets/app.js"></script>',
			`<script>globalThis.__ASSETS__ = ${JSON.stringify(manifest)};</script>\n\t\t<script type="module" src="${manifest.js}"></script>`,
		);
}

const manifestFile = join(publicDir, "assets", "manifest.json");

function readManifest(): Manifest | null {
	try {
		return JSON.parse(readFileSync(manifestFile, "utf8")) as Manifest;
	} catch {
		return null;
	}
}

// The page is built once per build: a rebuild (new manifest) while the server runs must
// not leave it pointing at the deleted files of the previous build.
let page: { html: string; built: number } | null = null;
function indexHtml(): string {
	const built = existsSync(manifestFile) ? statSync(manifestFile).mtimeMs : 0;
	if (page?.built !== built) {
		page = { html: pageHtml(readFileSync(join(publicDir, "index.html"), "utf8"), readManifest()), built };
	}
	return page.html;
}

/** Hashed build output never changes, so browsers may keep it; the rest is revalidated. */
const HASHED = /^\/assets\/(app-\w+\.(js|css)(\.map)?$|chunks\/|monaco-\w+\/)/;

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

		// the audio player's example sound and the coach mark's example picture. public/assets
		// is the build's own folder, cleaned on every build, so what the docs keep by hand
		// lives beside it instead.
		if (pathname.startsWith("/sounds/") || pathname.startsWith("/images/")) {
			const file = inside(publicDir, pathname);
			if (!file || !existsSync(file) || !statSync(file).isFile()) return new Response("Not found", { status: 404 });
			return new Response(Bun.file(file), { headers: { "cache-control": "no-cache" } });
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
				headers: {
					"cache-control": !dev && HASHED.test(pathname) ? "public, max-age=31536000, immutable" : "no-cache",
				},
			});
		}

		return new Response(indexHtml(), {
			headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache" },
		});
	},
});

console.log(`simba docs → http://localhost:${server.port}`);
