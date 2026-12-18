import { FLOATING_ACTION_BUTTON_SIZES, FLOATING_ACTION_BUTTON_VARIANTS } from "simba/floating-action-button";
import { defineDocs, enumOptions } from "../../docs/spec";

export const floatingActionButtonDocs = defineDocs({
	id: "floating-action-button",
	tag: "FloatingActionButton",
	importFrom: "simba/floating-action-button",
	spectrum: {
		package: "@spectrum-css/floatingactionbutton",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-floating-action-button--docs",
	},
	props: {
		variant: {
			type: "enum",
			default: "primary",
			group: "appearance",
			options: enumOptions(FLOATING_ACTION_BUTTON_VARIANTS),
		},
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(FLOATING_ACTION_BUTTON_SIZES),
		},
		icon: { type: "icon", default: "Add", group: "content" },
		label: { type: "string", default: "", example: "New message", group: "content" },
		disabled: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: { label: "New message" } },
		{ id: "secondary", values: { variant: "secondary", icon: "Edit", label: "Edit" } },
		{ id: "danger", values: { variant: "danger", icon: "Delete", label: "Delete" } },
		{ id: "light", values: { variant: "light", icon: "Camera", label: "Take a photo" } },
		{ id: "large", values: { size: "L", label: "New message" } },
		{ id: "small", values: { size: "S", label: "New message" } },
		{ id: "disabled", values: { disabled: true, label: "New message" } },
	],
	events: ["click"],
	mods: [
		"--mod-floating-action-button-background-color",
		"--mod-floating-action-button-icon-color",
		"--mod-floating-action-button-size",
		"--mod-floating-action-button-icon-size",
	],
});
