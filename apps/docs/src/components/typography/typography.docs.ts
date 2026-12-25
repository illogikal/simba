import { BODY_SIZES } from "simba/body";
import { CODE_SIZES } from "simba/code";
import { DETAIL_SIZES } from "simba/detail";
import { HEADING_SIZES } from "simba/heading";
import { defineDocs, enumOptions, type PropValue } from "../../docs/spec";

/**
 * The Typography page shows the four text tags together and sets them all at once: the
 * controls below `lang` are the demo's (`preview`), not the block's. Each tag takes what it
 * has: a size it lacks goes to its nearest one, `light` is a Heading's light weight and a
 * Detail's light, `serif` skips Code, and `pre` is Code's. The code sample writes out exactly
 * that, one tag per line, so what the page shows is what the code makes.
 */
export const TYPOGRAPHY_TYPES = ["all", "detail", "heading", "body", "code"];
const TYPES = ["detail", "heading", "body", "code"] as const;
type Kind = (typeof TYPES)[number];

const SIZES: Record<Kind, readonly string[]> = {
	heading: HEADING_SIZES,
	body: BODY_SIZES,
	detail: DETAIL_SIZES,
	code: CODE_SIZES,
};
// the whole scale, small to large, for the shared control
const SCALE: readonly string[] = HEADING_SIZES;

const TAGS: Record<Kind, string> = { heading: "Heading", body: "Body", detail: "Detail", code: "Code" };

/** The words each tag shows when the Text field is empty (the sample's, in English). */
const SAMPLE_TEXT: Record<Kind, string> = {
	detail: "Account",
	heading: "Billing and invoices",
	body: "Your plan renews on the first of each month.",
	code: "bun run check",
};

/** The size a tag is drawn at for the shared size: its own, or the nearest one it has. */
export function sizeFor(kind: Kind, size: string): string {
	const own = SIZES[kind];
	if (own.includes(size)) return size;
	const at = SCALE.indexOf(size);
	let best = own[0]!;
	for (const candidate of own)
		if (Math.abs(SCALE.indexOf(candidate) - at) < Math.abs(SCALE.indexOf(best) - at)) best = candidate;
	return best;
}

/** What the playground's shared controls come to on one tag: only the props it has. */
export function propsFor(kind: Kind, values: Record<string, PropValue>): Record<string, PropValue> {
	const out: Record<string, PropValue> = { size: sizeFor(kind, String(values.size ?? "M")) };
	if (values.serif && kind !== "code") out.serif = true;
	if (values.emphasized) out.emphasized = true;
	if (values.strong) out.strong = true;
	if (values.light && kind === "heading") out.weight = "light";
	if (values.light && kind === "detail") out.light = true;
	if (values.inline) out.inline = true;
	if (values.pre && kind === "code") out.pre = true;
	if (values.noMargin) out.noMargin = true;
	if (values.color) out.color = String(values.color);
	// on the docs stage a heading sits under the page's h1
	if (kind === "heading") out.level = 2;
	return out;
}

/** The tags the Type control shows, in reading order. */
export function shownKinds(type: PropValue | undefined): Kind[] {
	return type && type !== "all" ? [type as Kind] : [...TYPES];
}

function attr(key: string, value: PropValue): string {
	if (value === true) return `${key}=yes`;
	if (typeof value === "number") return `${key}=${value}`;
	return `${key}='${value}'`;
}

export const typographyDocs = defineDocs({
	id: "typography",
	tag: "Typography",
	importFrom: "simba/typography",
	spectrum: {
		package: "@spectrum-css/typography",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-typography--docs",
	},
	props: {
		lang: { type: "string", default: "", group: "content" },
		type: { type: "enum", default: "all", preview: true, group: "content", options: enumOptions(TYPOGRAPHY_TYPES) },
		text: { type: "string", default: "", preview: true, group: "content" },
		size: { type: "enum", default: "M", preview: true, group: "appearance", options: enumOptions(SCALE, "raw") },
		color: { type: "color", default: "", preview: true, group: "appearance" },
		serif: { type: "boolean", default: false, preview: true, group: "appearance" },
		emphasized: { type: "boolean", default: false, preview: true, group: "appearance" },
		strong: { type: "boolean", default: false, preview: true, group: "appearance" },
		light: { type: "boolean", default: false, preview: true, group: "appearance" },
		inline: { type: "boolean", default: false, preview: true, group: "appearance" },
		pre: { type: "boolean", default: false, preview: true, group: "appearance" },
		noMargin: { type: "boolean", default: false, preview: true, group: "appearance" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "large", values: { size: "XL" } },
		{ id: "serif", values: { serif: true } },
		{ id: "colored", values: { color: "var(--spectrum-accent-content-color-default)", strong: true } },
		{ id: "inline", values: { inline: true, noMargin: true } },
		{ id: "japanese", values: { lang: "ja" } },
	],
	slots: ["default"],
	sample: {
		imports: TYPES.map((kind) => `import { ${TAGS[kind]} } from 'simba/${kind}'`),
		children: (values) =>
			shownKinds(values.type).map((kind) => {
				const props = propsFor(kind, values);
				const attrs = Object.entries(props)
					.filter(([key, value]) => !(key === "size" && value === "M"))
					.map(([key, value]) => attr(key, value));
				const text = String(values.text || SAMPLE_TEXT[kind]).replaceAll("'", "\\'");
				return `<${TAGS[kind]}${attrs.length ? ` ${attrs.join(" ")}` : ""}> '${text}'`;
			}),
	},
});
