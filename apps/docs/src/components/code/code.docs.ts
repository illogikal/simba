import { CODE_SIZES } from "simba/code";
import { defineDocs, enumOptions } from "../../docs/spec";

export const codeDocs = defineDocs({
	id: "code",
	tag: "Code",
	importFrom: "simba/code",
	spectrum: {
		package: "@spectrum-css/typography",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-typography--docs",
	},
	props: {
		text: { type: "string", default: "", example: "bun run check", group: "content", content: true },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(CODE_SIZES, "raw") },
		strong: { type: "boolean", default: false, group: "appearance" },
		emphasized: { type: "boolean", default: false, group: "appearance" },
		color: { type: "color", default: "", group: "appearance" },
		inline: { type: "boolean", default: false, group: "appearance" },
		noMargin: { type: "boolean", default: false, group: "appearance" },
		pre: { type: "boolean", default: false, group: "appearance" },
	},
	presets: [
		{ id: "default", values: { text: "bun run check" } },
		{ id: "large", values: { text: "--spectrum-gray-100", size: "XL" } },
		{ id: "strong", values: { text: "bun run check", strong: true } },
		{ id: "block", values: { text: "bun install\nbun run check\nbun run e2e", pre: true } },
	],
	slots: ["default"],
});
