import metadata from "@spectrum-css/icon/metadata.json";
import { ICON_SIZES } from "imba-spectrum-next/icon";
import { defineDocs, enumOptions } from "../../docs/spec";

export const iconDocs = defineDocs({
	id: "icon",
	tag: "Icon",
	importFrom: "imba-spectrum-next/icon",
	spectrum: {
		package: "@spectrum-css/icon",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-icon--docs",
	},
	props: {
		name: {
			type: "icon",
			default: "",
			example: "Star",
			group: "icon",
		},
		size: {
			type: "enum",
			default: "M",
			group: "icon",
			options: enumOptions(ICON_SIZES, "raw"),
		},
		label: {
			type: "string",
			default: "",
			group: "accessibility",
		},
		flipRtl: {
			type: "boolean",
			default: false,
			group: "accessibility",
		},
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "largeLabelled", values: { name: "Star", size: "XL", label: "Favorite" } },
		{ id: "directionAware", values: { name: "ChevronRight", size: "L", flipRtl: true } },
		{ id: "small", values: { name: "Checkmark", size: "S" } },
	],
	mods: (metadata as { modifiers: string[] }).modifiers,
});
