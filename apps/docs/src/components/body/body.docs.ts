import { BODY_SIZES } from "simba/body";
import { defineDocs, enumOptions } from "../../docs/spec";

export const bodyDocs = defineDocs({
	id: "body",
	tag: "Body",
	importFrom: "simba/body",
	spectrum: {
		package: "@spectrum-css/typography",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-typography--docs",
	},
	props: {
		text: {
			type: "string",
			default: "",
			example: "Your plan renews on the first of each month. You can change it at any time.",
			group: "content",
			content: true,
		},
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(BODY_SIZES, "raw") },
		serif: { type: "boolean", default: false, group: "appearance" },
		strong: { type: "boolean", default: false, group: "appearance" },
		emphasized: { type: "boolean", default: false, group: "appearance" },
		color: { type: "color", default: "", group: "appearance" },
		inline: { type: "boolean", default: false, group: "appearance" },
		noMargin: { type: "boolean", default: false, group: "appearance" },
	},
	presets: [
		{ id: "default", values: { text: "Your plan renews on the first of each month. You can change it at any time." } },
		{ id: "large", values: { text: "Your plan renews on the first of each month.", size: "XL" } },
		{ id: "serif", values: { text: "Your plan renews on the first of each month.", serif: true } },
		{ id: "strong", values: { text: "Your plan renews on the first of each month.", strong: true } },
		{ id: "emphasized", values: { text: "Your plan renews on the first of each month.", emphasized: true } },
	],
	slots: ["default"],
});
