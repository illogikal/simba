/**
 * Copies Adobe's Spectrum illustrations into the library as data.
 *
 * An IllustratedMessage shows a drawing over its words — an empty tray, a torn page, a dish
 * aerial that found nothing. Those drawings are Adobe's own, and nothing in this library is
 * drawn by hand, so they are read out of @spectrum-icons/illustrations (where they ship as
 * React components) and written into one generated file as plain SVG markup.
 *
 *   bun run illustrations            writes the generated file
 *   bun run illustrations --check    fails if that file is not what this tool would write
 *
 * The package is a devDependency: React never reaches the bundle, only the geometry does.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dir, "..");
const source = join(root, "node_modules/@spectrum-icons/illustrations");
const out = join(root, "packages/components/src/components/illustrated-message/illustrations.generated.ts");

/** The name a page asks for, and the file Adobe ships it in. */
const WANTED: Record<string, string> = {
	upload: "Upload",
	notFound: "NotFound",
	error: "Error",
	file: "File",
	folder: "Folder",
	noSearchResults: "NoSearchResults",
	timeout: "Timeout",
	unauthorized: "Unauthorized",
	unavailable: "Unavailable",
};

/** Attributes SVG spells with capitals; everything else goes from camelCase to kebab-case. */
const KEPT = new Set([
	"viewBox",
	"preserveAspectRatio",
	"gradientUnits",
	"gradientTransform",
	"patternUnits",
	"patternContentUnits",
	"clipPathUnits",
	"markerWidth",
	"markerHeight",
	"refX",
	"refY",
	"spreadMethod",
	"stdDeviation",
	"baseFrequency",
	"numOctaves",
	"textLength",
	"startOffset",
]);

function attribute(name: string): string {
	if (KEPT.has(name)) return name;
	if (name === "className") return "class";
	return name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

function escapeAttribute(value: string): string {
	return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/**
 * One shape of a drawing, with every attribute it needs spelled out — a group's paint is
 * pushed down onto its children here, so a component can draw each shape as a real element
 * rather than setting markup through `innerHTML`, which never reaches a page rendered on a
 * server.
 */
interface Part {
	tag: "path" | "circle";
	d: string;
	cx: string;
	cy: string;
	r: string;
	fill: string;
	stroke: string;
	strokeWidth: string;
	strokeLinecap: string;
	strokeLinejoin: string;
	strokeMiterlimit: string;
	transform: string;
}

interface Drawing {
	width: string;
	height: string;
	parts: Part[];
	/**
	 * How the drawing is painted. Adobe draws most of them as lines — a group with `fill:
	 * none` and stroke widths — and a few as solid shapes. Which it is decides what the
	 * shapes inherit where they say nothing themselves.
	 */
	mode: "stroke" | "fill";
}

/**
 * Adobe's older drawings paint themselves with the global colour tokens of Spectrum 1
 * (`--spectrum-global-color-gray-50`), which this library's token set does not carry. Those
 * names map one for one onto the ones it does, and the old name is left as the fallback so a
 * page that still defines it is not broken.
 */
function colours(value: string): string {
	return value.replace(
		/var\(--spectrum-global-color-([a-z0-9-]+)\)/g,
		"var(--spectrum-$1, var(--spectrum-global-color-$1))",
	);
}

/** The attributes of one element, as written. */
function attributesOf(markup: string): Record<string, string> {
	const found: Record<string, string> = {};
	for (const match of markup.matchAll(/([a-zA-Z-]+)="([^"]*)"/g)) found[match[1] ?? ""] = colours(match[2] ?? "");
	return found;
}

/**
 * Every shape in the drawing, with the paint of the groups around it folded in. The shapes
 * come out in the order they are drawn, which is the order they overlap in.
 */
function flatten(body: string, inherited: Record<string, string>, mode: "stroke" | "fill"): Part[] {
	const parts: Part[] = [];
	const pattern = /<(g|path|circle)\b([^>]*?)(\/?)>/g;
	const stack: Record<string, string>[] = [inherited];
	let match: RegExpExecArray | null = pattern.exec(body);
	let cursor = 0;
	while (match) {
		// a group that has just closed gives its paint back
		const before = body.slice(cursor, match.index);
		for (const _ of before.matchAll(/<\/g>/g)) if (stack.length > 1) stack.pop();
		cursor = match.index + match[0].length;
		const tag = match[1] ?? "";
		const attrs = { ...(stack[stack.length - 1] ?? {}), ...attributesOf(match[2] ?? "") };
		if (tag === "g") {
			stack.push(attrs);
		} else {
			parts.push({
				tag: tag as "path" | "circle",
				d: attrs.d ?? "",
				cx: attrs.cx ?? "",
				cy: attrs.cy ?? "",
				r: attrs.r ?? "",
				fill: attrs.fill ?? (mode === "fill" ? "currentColor" : "none"),
				stroke: attrs.stroke ?? (mode === "fill" ? "none" : "currentColor"),
				strokeWidth: attrs["stroke-width"] ?? "1",
				strokeLinecap: attrs["stroke-linecap"] ?? "butt",
				strokeLinejoin: attrs["stroke-linejoin"] ?? "miter",
				strokeMiterlimit: attrs["stroke-miterlimit"] ?? "4",
				transform: attrs.transform ?? "",
			});
		}
		match = pattern.exec(body);
	}
	return parts;
}

/**
 * Runs Adobe's module with a React that builds markup instead of elements, which is the one
 * way to read a drawing out of a file that only exists as code.
 */
function readIllustration(file: string): Drawing {
	const code = readFileSync(join(source, `${file}.js`), "utf8");
	const marker = { illustration: true };
	const createElement = (type: unknown, props: Record<string, unknown> | null, ...children: unknown[]): string => {
		const inside = children.flat(Infinity).filter(Boolean).join("");
		if (type === marker) return inside;
		const name = String(type);
		const attrs = Object.entries(props ?? {})
			.filter(([key]) => key !== "children")
			.map(([key, value]) => ` ${attribute(key)}="${escapeAttribute(String(value))}"`)
			.join("");
		return inside ? `<${name}${attrs}>${inside}</${name}>` : `<${name}${attrs}/>`;
	};
	const require_ = (name: string) => {
		if (name.includes("Illustration")) return { Illustration: marker };
		if (name === "react") return { default: { createElement }, createElement };
		if (name.includes("interopRequireDefault")) return (value: unknown) => value;
		return {};
	};
	const exports: Record<string, unknown> = {};
	const module = { exports };
	new Function("require", "exports", "module", code)(require_, exports, module);
	const component = (exports.default ?? module.exports) as (props: unknown) => string;
	const svg = component({});
	const width = /<svg[^>]*\bwidth="([^"]+)"/.exec(svg)?.[1];
	const height = /<svg[^>]*\bheight="([^"]+)"/.exec(svg)?.[1];
	if (!width || !height) throw new Error(`${file}: no size on the drawing`);
	const body = svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
	const mode = /fill="none"/.test(body) || /stroke-width=/.test(body) ? "stroke" : "fill";
	const paint = mode === "fill" ? { fill: "currentColor", stroke: "none" } : { fill: "none", stroke: "currentColor" };
	return { width, height, parts: flatten(body, paint, mode), mode };
}

function render() {
	const drawings = Object.fromEntries(
		Object.entries(WANTED).map(([name, file]) => [name, readIllustration(file)] as const),
	);
	const lines: string[] = [];
	lines.push("// Generated by `bun run illustrations` from @spectrum-icons/illustrations.");
	lines.push("// Do not edit by hand.");
	lines.push("//");
	lines.push("// Adobe's own Spectrum illustrations, as shapes a component draws. Each one carries the");
	lines.push("// size it was drawn at, which becomes its viewBox, so it scales without being redrawn.");
	lines.push("");
	lines.push("/** One shape of a drawing, with every attribute it is drawn with. */");
	lines.push("export interface IllustrationPart {");
	lines.push('\ttag: "path" | "circle";');
	lines.push("\td: string;");
	lines.push("\tcx: string;");
	lines.push("\tcy: string;");
	lines.push("\tr: string;");
	lines.push("\tfill: string;");
	lines.push("\tstroke: string;");
	lines.push("\tstrokeWidth: string;");
	lines.push("\tstrokeLinecap: string;");
	lines.push("\tstrokeLinejoin: string;");
	lines.push("\tstrokeMiterlimit: string;");
	lines.push("\ttransform: string;");
	lines.push("}");
	lines.push("");
	lines.push("export interface IllustrationArt {");
	lines.push("\twidth: number;");
	lines.push("\theight: number;");
	lines.push("\tparts: IllustrationPart[];");
	lines.push("\t/** Lines or solid shapes, which is what the shapes inherit where they say nothing. */");
	lines.push('\tmode: "stroke" | "fill";');
	lines.push("}");
	lines.push("");
	lines.push("export const ILLUSTRATION_ART = {");
	for (const [name, art] of Object.entries(drawings)) {
		lines.push(`\t${name}: {`);
		lines.push(`\t\twidth: ${Number(art.width)},`);
		lines.push(`\t\theight: ${Number(art.height)},`);
		lines.push(`\t\tmode: ${JSON.stringify(art.mode)},`);
		lines.push("\t\tparts: [");
		for (const part of art.parts) lines.push(`\t\t\t${JSON.stringify(part)},`);
		lines.push("\t\t],");
		lines.push("\t},");
	}
	lines.push("} satisfies Record<string, IllustrationArt>;");
	lines.push("");
	lines.push("/** The illustrations a page can ask for by name. */");
	lines.push(`export const ILLUSTRATIONS = ${JSON.stringify(Object.keys(drawings))} as const;`);
	lines.push("");
	lines.push("export type IllustrationName = (typeof ILLUSTRATIONS)[number];");
	lines.push("");
	lines.push("/** One illustration, or the first one when nothing goes by that name. */");
	lines.push("export function illustration(name: string): IllustrationArt {");
	lines.push("\tconst art = ILLUSTRATION_ART as Record<string, IllustrationArt | undefined>;");
	lines.push(`\treturn art[name] ?? ILLUSTRATION_ART.${Object.keys(drawings)[0]};`);
	lines.push("}");
	lines.push("");
	return lines.join("\n");
}

const wanted = render();
const check = process.argv.includes("--check");
const current = (() => {
	try {
		return readFileSync(out, "utf8");
	} catch {
		return null;
	}
})();

if (check) {
	if (current !== wanted) {
		console.error("illustrations.generated.ts is out of date — run `bun run illustrations`");
		process.exit(1);
	}
	console.log("illustrations.generated.ts is up to date");
} else if (current === wanted) {
	console.log("illustrations.generated.ts is already up to date");
} else {
	writeFileSync(out, wanted);
	console.log(`wrote ${out}`);
}
