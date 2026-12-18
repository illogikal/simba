import { DIVIDER_SIZES, DIVIDER_STATICS } from "simba/divider";
import { defineDocs, enumOptions } from "../../docs/spec";

export const dividerDocs = defineDocs({
	id: "divider",
	tag: "Divider",
	importFrom: "simba/divider",
	spectrum: {
		package: "@spectrum-css/divider",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-divider--docs",
	},
	props: {
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(DIVIDER_SIZES),
		},
		vertical: { type: "boolean", default: false, group: "appearance" },
		static: {
			type: "enum",
			default: "none",
			group: "appearance",
			options: enumOptions(DIVIDER_STATICS),
		},
		label: { type: "string", default: "", example: "or", group: "content" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "large", values: { size: "L" } },
		{ id: "small", values: { size: "S" } },
		{ id: "labelled", values: { label: "or" } },
		{ id: "vertical", values: { vertical: true } },
	],
	mods: [
		"--mod-divider-thickness",
		"--mod-divider-background-color",
		"--mod-divider-label-gap",
		"--mod-divider-label-color",
	],
});
