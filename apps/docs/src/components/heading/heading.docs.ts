import { HEADING_SIZES, HEADING_WEIGHTS } from "simba/heading";
import { defineDocs, enumOptions } from "../../docs/spec";

export const headingDocs = defineDocs({
	id: "heading",
	tag: "Heading",
	importFrom: "simba/heading",
	spectrum: {
		package: "@spectrum-css/typography",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-typography--docs",
	},
	props: {
		text: { type: "string", default: "", example: "Billing and invoices", group: "content", content: true },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(HEADING_SIZES, "raw") },
		weight: { type: "enum", default: "default", group: "appearance", options: enumOptions(HEADING_WEIGHTS) },
		serif: { type: "boolean", default: false, group: "appearance" },
		strong: { type: "boolean", default: false, group: "appearance" },
		emphasized: { type: "boolean", default: false, group: "appearance" },
		level: { type: "number", default: 0, min: 0, max: 6, step: 1, group: "accessibility" },
		color: { type: "color", default: "", group: "appearance" },
		inline: { type: "boolean", default: false, group: "appearance" },
		noMargin: { type: "boolean", default: false, group: "appearance" },
	},
	presets: [
		{ id: "default", values: { text: "Billing and invoices" } },
		{ id: "large", values: { text: "Billing and invoices", size: "XXL" } },
		{ id: "heavy", values: { text: "Billing and invoices", size: "L", weight: "heavy" } },
		{ id: "light", values: { text: "Billing and invoices", size: "L", weight: "light" } },
		{ id: "serif", values: { text: "Billing and invoices", size: "L", serif: true } },
		{ id: "emphasized", values: { text: "Billing and invoices", emphasized: true } },
	],
	slots: ["default"],
});
