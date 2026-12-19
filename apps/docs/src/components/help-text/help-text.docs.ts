import { HELP_TEXT_SIZES, HELP_TEXT_VARIANTS } from "simba/help-text";
import { defineDocs, enumOptions } from "../../docs/spec";

export const helpTextDocs = defineDocs({
	id: "help-text",
	tag: "HelpText",
	importFrom: "simba/help-text",
	spectrum: {
		package: "@spectrum-css/helptext",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-help-text--docs",
	},
	props: {
		label: {
			type: "string",
			default: "",
			example: "Enter a name people will recognise",
			content: true,
			group: "content",
		},
		variant: {
			type: "enum",
			default: "neutral",
			group: "appearance",
			options: enumOptions(HELP_TEXT_VARIANTS),
		},
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(HELP_TEXT_SIZES),
		},
		icon: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
		disabled: {
			type: "boolean",
			default: false,
			group: "state",
		},
	},
	presets: [
		{ id: "default", values: {} },
		{
			id: "error",
			values: { variant: "negative", icon: true, label: "That name is already taken" },
		},
		{ id: "large", values: { size: "L" } },
		{ id: "disabled", values: { disabled: true } },
	],
	slots: ["default"],
	mods: [],
});
