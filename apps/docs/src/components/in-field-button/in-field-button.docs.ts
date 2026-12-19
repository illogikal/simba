import { IN_FIELD_BUTTON_POSITIONS, IN_FIELD_BUTTON_SIZES } from "simba/in-field-button";
import { defineDocs, enumOptions } from "../../docs/spec";

export const inFieldButtonDocs = defineDocs({
	id: "in-field-button",
	tag: "InFieldButton",
	importFrom: "simba/in-field-button",
	spectrum: {
		package: "@spectrum-css/infieldbutton",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-in-field-button--docs",
	},
	props: {
		icon: {
			type: "string",
			default: "ChevronDown",
			example: "ChevronDown",
			group: "content",
		},
		label: {
			type: "string",
			default: "",
			example: "Show the list",
			group: "content",
		},
		position: {
			type: "enum",
			default: "right",
			group: "appearance",
			options: enumOptions(IN_FIELD_BUTTON_POSITIONS),
		},
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(IN_FIELD_BUTTON_SIZES),
		},
		quiet: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
		controls: {
			type: "string",
			default: "",
			group: "content",
		},
		disabled: {
			type: "boolean",
			default: false,
			group: "state",
		},
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "standalone", values: { position: "standalone" } },
		{ id: "onTheLeft", values: { position: "left" } },
		{ id: "stepperUp", values: { icon: "ChevronUp", position: "top", label: "Add one" } },
		{ id: "quiet", values: { quiet: true } },
		{ id: "large", values: { size: "L" } },
		{ id: "disabled", values: { disabled: true } },
	],
	events: ["click"],
	mods: [],
});
