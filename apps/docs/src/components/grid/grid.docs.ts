import { GRID_ALIGNS } from "simba/grid";
import { defineDocs, enumOptions } from "../../docs/spec";
import { SPACING_SUGGESTIONS } from "../flex/flex.docs";

export const gridDocs = defineDocs({
	id: "grid",
	tag: "Grid",
	importFrom: "simba/grid",
	props: {
		columns: {
			type: "string",
			default: "auto",
			group: "appearance",
			suggestions: enumOptions(["auto", "1", "2", "3", "4", "2fr 1fr", "4fr 3fr", "240px 1fr"], "raw"),
		},
		minItemWidth: { type: "string", default: "", example: "120", group: "appearance" },
		gap: { type: "string", default: "300", group: "appearance", suggestions: SPACING_SUGGESTIONS },
		rowGap: { type: "string", default: "", group: "appearance", suggestions: SPACING_SUGGESTIONS },
		align: { type: "enum", default: "stretch", group: "appearance", options: enumOptions(GRID_ALIGNS) },
		stackBelow: { type: "string", default: "", group: "behaviour" },
		list: { type: "boolean", default: false, group: "accessibility" },
		label: { type: "string", default: "", group: "accessibility" },
	},
	presets: [
		{ id: "default", values: { minItemWidth: "120" } },
		{ id: "three", values: { columns: "3" } },
		{ id: "split", values: { columns: "2fr 1fr", stackBelow: "480" } },
		{ id: "sidebar", values: { columns: "120px 1fr", gap: "200" } },
	],
	slots: ["default"],
	sample: { children: ["<div> '1'", "<div> '2'", "<div> '3'", "<div> '4'", "<div> '5'", "<div> '6'"] },
});
