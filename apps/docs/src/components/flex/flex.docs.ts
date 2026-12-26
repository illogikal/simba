import { FLEX_ALIGNS, FLEX_DIRECTIONS, FLEX_JUSTIFIES, SPACING_TOKENS } from "simba/flex";
import { defineDocs, enumOptions } from "../../docs/spec";

/** Spectrum's spacing scale, then a few CSS values, as what a spacing field offers. */
export const SPACING_SUGGESTIONS = enumOptions(
	[...SPACING_TOKENS, "1rem", "12px 24px", "clamp(8px, 2vw, 24px)"],
	"raw",
);

export const flexDocs = defineDocs({
	id: "flex",
	tag: "Flex",
	importFrom: "simba/flex",
	props: {
		direction: { type: "enum", default: "row", group: "appearance", options: enumOptions(FLEX_DIRECTIONS) },
		gap: { type: "string", default: "200", group: "appearance", suggestions: SPACING_SUGGESTIONS },
		align: { type: "enum", default: "stretch", group: "appearance", options: enumOptions(FLEX_ALIGNS) },
		justify: { type: "enum", default: "start", group: "appearance", options: enumOptions(FLEX_JUSTIFIES) },
		wrap: { type: "boolean", default: false, group: "appearance" },
		inline: { type: "boolean", default: false, group: "appearance" },
		padding: { type: "string", default: "", group: "appearance", suggestions: SPACING_SUGGESTIONS },
		list: { type: "boolean", default: false, group: "accessibility" },
		label: { type: "string", default: "", group: "accessibility" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "column", values: { direction: "column", gap: "100" } },
		{ id: "toolbar", values: { justify: "between", align: "center" } },
		{ id: "wrapping", values: { wrap: true, gap: "75" } },
		{ id: "css", values: { gap: "clamp(8px, 2vw, 24px)", padding: "12px 24px" } },
	],
	slots: ["default"],
	sample: { children: ["<div> '1'", "<div> '2'", "<div> '3'"] },
});
