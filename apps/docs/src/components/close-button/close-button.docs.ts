import { CLOSE_BUTTON_SIZES, CLOSE_BUTTON_STATICS } from "simba/close-button";
import { defineDocs, enumOptions } from "../../docs/spec";

export const closeButtonDocs = defineDocs({
	id: "close-button",
	tag: "CloseButton",
	importFrom: "simba/close-button",
	spectrum: {
		package: "@spectrum-css/closebutton",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-close-button--docs",
	},
	props: {
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(CLOSE_BUTTON_SIZES),
		},
		static: {
			type: "enum",
			default: "none",
			group: "appearance",
			options: enumOptions(CLOSE_BUTTON_STATICS),
		},
		disabled: {
			type: "boolean",
			default: false,
			group: "state",
		},
		label: {
			type: "string",
			default: "Close",
			group: "content",
		},
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "small", values: { size: "S" } },
		{ id: "staticWhite", values: { static: "white" } },
		{ id: "staticBlack", values: { static: "black" } },
		{ id: "disabled", values: { disabled: true } },
	],
	events: ["click"],
	mods: [],
	stage: (values) => (values.static === "white" ? "dark" : values.static === "black" ? "light" : "default"),
});
