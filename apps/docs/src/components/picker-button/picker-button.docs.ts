import { PICKER_BUTTON_POSITIONS, PICKER_BUTTON_SIZES } from "simba/picker-button";
import { defineDocs, enumOptions } from "../../docs/spec";

export const pickerButtonDocs = defineDocs({
	id: "picker-button",
	tag: "PickerButton",
	importFrom: "simba/picker-button",
	spectrum: {
		package: "@spectrum-css/pickerbutton",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-picker-button--docs",
	},
	props: {
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(PICKER_BUTTON_SIZES) },
		position: {
			type: "enum",
			default: "right",
			group: "appearance",
			options: enumOptions(PICKER_BUTTON_POSITIONS),
		},
		// `chevron` and `calendar` are drawn by the component; any other value is taken as a
		// workflow icon's name and loaded, so this is a string rather than a list of two.
		icon: { type: "string", default: "chevron", example: "chevron", group: "content" },
		label: { type: "string", default: "", example: "", group: "content" },
		quiet: { type: "boolean", default: false, group: "appearance" },
		rounded: { type: "boolean", default: false, group: "appearance" },
		open: { type: "boolean", default: false, group: "state" },
		invalid: { type: "boolean", default: false, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
		focusable: { type: "boolean", default: true, group: "state" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "calendar", values: { icon: "calendar" } },
		{ id: "withLabel", values: { label: "Add", position: "standalone" } },
		{ id: "quietOpen", values: { quiet: true, open: true } },
	],
	events: ["click"],
	mods: ["--mod-picker-button-background-color", "--mod-picker-button-border-color", "--mod-picker-button-icon-color"],
});
