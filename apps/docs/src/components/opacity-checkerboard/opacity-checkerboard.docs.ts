import { defineDocs } from "../../docs/spec";

export const opacityCheckerboardDocs = defineDocs({
	id: "opacity-checkerboard",
	tag: "OpacityCheckerboard",
	importFrom: "simba/opacity-checkerboard",
	spectrum: {
		package: "@spectrum-css/opacitycheckerboard",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-opacitycheckerboard--docs",
	},
	props: {
		position: { type: "string", default: "", group: "appearance" },
		size: { type: "string", default: "", group: "appearance" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "small", values: { size: "4px" } },
		{ id: "shifted", values: { position: "8px 8px" } },
	],
	slots: ["default"],
	sample: { children: ["<img src='/images/cutout.svg' alt='A cut-out leaf'>"] },
});
