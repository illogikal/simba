import { ICON_SETS, ICON_SIZES } from "simba/icon";
import { defineDocs, enumOptions } from "../../docs/spec";

export const iconDocs = defineDocs({
	id: "icon",
	tag: "Icon",
	importFrom: "simba/icon",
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
			// the name field's library menu covers Spectrum's two sets as well as the other packs:
			// a UI icon is written `ui:ChevronDown100`
		},
		size: {
			type: "enum",
			default: "M",
			group: "icon",
			options: enumOptions(ICON_SIZES, "raw"),
		},
		// still a prop (and in the API table), but not a field of its own on this page: the name
		// field's library menu chooses between the workflow and the UI icons
		iconSet: {
			type: "enum",
			default: "workflow",
			group: "icon",
			options: enumOptions(ICON_SETS),
			hidden: true,
		},
		fill: {
			type: "color",
			default: "",
			group: "appearance",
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
		{ id: "filled", values: { name: "Delete", size: "L", fill: "var(--spectrum-negative-content-color-default)" } },
		{ id: "uiIcon", values: { name: "ui:ChevronDown100" } },
		// the icon sets the docs register (simba/icon-sets): a name with its pack before the colon
		{ id: "lucide", values: { name: "lucide:rocket", size: "XL", label: "Rocket" } },
		{ id: "tabler", values: { name: "tabler:rocket", size: "XL", label: "Rocket" } },
		{ id: "phosphor", values: { name: "phosphor:rocket-duotone", size: "XL", label: "Rocket" } },
		{ id: "spinner", values: { name: "spinners:ring-resize", size: "XL", label: "Loading" } },
	],
});
