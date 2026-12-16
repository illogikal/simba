import { defineDocs } from "../../docs/spec";

export const colorLoupeDocs = defineDocs({
	id: "color-loupe",
	tag: "ColorLoupe",
	importFrom: "simba/color-loupe",
	spectrum: {
		package: "@spectrum-css/colorloupe",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-color-loupe--docs",
	},
	props: {
		color: { type: "string", default: "#1473e6", example: "#e68a14", group: "content" },
		open: { type: "boolean", default: false, example: true, group: "state" },
		flipped: { type: "boolean", default: false, group: "appearance" },
		disabled: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: { open: true } },
		{ id: "closed", values: { open: false } },
		{ id: "flipped", values: { open: true, flipped: true } },
	],
	slots: [],
	mods: [],
});
