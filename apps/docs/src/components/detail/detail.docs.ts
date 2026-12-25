import { DETAIL_SIZES } from "simba/detail";
import { defineDocs, enumOptions } from "../../docs/spec";

export const detailDocs = defineDocs({
	id: "detail",
	tag: "Detail",
	importFrom: "simba/detail",
	spectrum: {
		package: "@spectrum-css/typography",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-typography--docs",
	},
	props: {
		text: { type: "string", default: "", example: "Last edited", group: "content", content: true },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(DETAIL_SIZES, "raw") },
		light: { type: "boolean", default: false, group: "appearance" },
		serif: { type: "boolean", default: false, group: "appearance" },
		strong: { type: "boolean", default: false, group: "appearance" },
		emphasized: { type: "boolean", default: false, group: "appearance" },
		color: { type: "color", default: "", group: "appearance" },
		inline: { type: "boolean", default: false, group: "appearance" },
		noMargin: { type: "boolean", default: false, group: "appearance" },
	},
	presets: [
		{ id: "default", values: { text: "Last edited" } },
		{ id: "large", values: { text: "Last edited", size: "XL" } },
		{ id: "light", values: { text: "Last edited", size: "L", light: true } },
		{ id: "serif", values: { text: "Last edited", serif: true } },
	],
	slots: ["default"],
});
