import { defineDocs } from "../../docs/spec";

export const colorHandleDocs = defineDocs({
	id: "color-handle",
	tag: "ColorHandle",
	importFrom: "simba/color-handle",
	spectrum: {
		package: "@spectrum-css/colorhandle",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-color-handle--docs",
	},
	props: {
		color: { type: "string", default: "#1473e6", example: "#e68a14", group: "content" },
		focused: { type: "boolean", default: false, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "focused", values: { focused: true } },
		{ id: "translucent", values: { color: "#e68a1480" } },
		{ id: "disabled", values: { disabled: true } },
	],
	slots: [],
	mods: [],
});
