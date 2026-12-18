import { defineDocs } from "../../docs/spec";

export const dropIndicatorDocs = defineDocs({
	id: "drop-indicator",
	tag: "DropIndicator",
	importFrom: "simba/drop-indicator",
	spectrum: {
		package: "@spectrum-css/dropindicator",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-drop-indicator--docs",
	},
	props: {
		vertical: { type: "boolean", default: false, group: "appearance" },
		label: { type: "string", default: "", example: "Drop here", group: "content" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "vertical", values: { vertical: true } },
		{ id: "labelled", values: { label: "Drop here" } },
	],
	mods: [
		"--mod-dropindicator-border-color",
		"--mod-dropindicator-border-size",
		"--mod-dropindicator-circle-color",
		"--mod-dropindicator-circle-size",
	],
});
