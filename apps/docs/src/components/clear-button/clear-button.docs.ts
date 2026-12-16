import { CLEAR_BUTTON_SIZES, CLEAR_BUTTON_TREATMENTS } from "simba/clear-button";
import { defineDocs, enumOptions } from "../../docs/spec";

export const clearButtonDocs = defineDocs({
	id: "clear-button",
	tag: "ClearButton",
	importFrom: "simba/clear-button",
	spectrum: {
		package: "@spectrum-css/clearbutton",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-clear-button--docs",
	},
	props: {
		label: { type: "string", default: "Clear", example: "Clear search", group: "accessibility" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(CLEAR_BUTTON_SIZES) },
		treatment: {
			type: "enum",
			default: "standard",
			group: "appearance",
			options: enumOptions(CLEAR_BUTTON_TREATMENTS),
		},
		quiet: { type: "boolean", default: false, group: "appearance" },
		disabled: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "quiet", values: { quiet: true } },
		{ id: "overBackground", values: { treatment: "overBackground" } },
		{ id: "disabled", values: { disabled: true } },
	],
	slots: [],
	mods: [],
});
