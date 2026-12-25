import { WELL_PADDINGS } from "simba/well";
import { defineDocs, enumOptions } from "../../docs/spec";

export const wellDocs = defineDocs({
	id: "well",
	tag: "Well",
	importFrom: "simba/well",
	spectrum: {
		package: "@spectrum-css/well",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-well--docs",
	},
	props: {
		padding: { type: "enum", default: "default", group: "appearance", options: enumOptions(WELL_PADDINGS) },
		label: { type: "string", default: "", group: "accessibility" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "noPadding", values: { padding: "none" } },
		{ id: "region", values: { label: "Preview" } },
	],
	slots: ["default"],
	sample: { children: ["<p> 'Anything at all can go in a well.'"] },
});
