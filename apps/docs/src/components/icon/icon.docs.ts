import metadata from "@spectrum-css/icon/metadata.json";
import type { DocSpec } from "../../docs/spec";

const SIZES = ["XXS", "XS", "S", "M", "L", "XL", "XXL"];

export const iconDocs: DocSpec = {
	id: "icon",
	name: "Icon",
	tag: "Icon",
	importFrom: "imba-spectrum-next/icon",
	description:
		"A Spectrum workflow icon by name, drawn in the current text color. Give it a label when it carries meaning on its own; leave the label empty when text next to it already says the same.",
	spectrum: {
		package: "@spectrum-css/icon",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-icon--docs",
	},
	props: {
		name: {
			type: "icon",
			default: "Star",
			group: "Icon",
			placeholder: "e.g. Edit",
			description: "Workflow icon name (`Edit`, `Delete`, `Star` …). The Icons field suggests every available name.",
		},
		size: {
			type: "enum",
			default: "M",
			group: "Icon",
			options: SIZES.map((value) => ({ value, label: value })),
			description: "Spectrum icon size.",
		},
		label: {
			type: "string",
			default: "",
			group: "Accessibility",
			placeholder: "e.g. Favorite",
			description: "Accessible name. Empty: the icon is decorative and hidden from screen readers.",
		},
		flip_rtl: {
			type: "boolean",
			default: false,
			group: "Accessibility",
			description: "Mirror the icon in right-to-left pages (for arrows and other direction-dependent icons).",
		},
	},
	presets: [
		{ name: "Default", values: {} },
		{ name: "Large, labelled", values: { name: "Star", size: "XL", label: "Favorite" } },
		{ name: "Direction-aware", values: { name: "ChevronRight", size: "L", flip_rtl: true } },
		{ name: "Small", values: { name: "Checkmark", size: "S" } },
	],
	mods: (metadata as { modifiers: string[] }).modifiers,
};
