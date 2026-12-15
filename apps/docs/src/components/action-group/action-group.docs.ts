import { ACTION_GROUP_ROLES, ACTION_GROUP_SIZES } from "simba/action-group";
import { defineDocs, enumOptions } from "../../docs/spec";

export const actionGroupDocs = defineDocs({
	id: "action-group",
	tag: "ActionGroup",
	importFrom: "simba/action-group",
	spectrum: {
		package: "@spectrum-css/actiongroup",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-action-group--docs",
	},
	props: {
		label: {
			type: "string",
			default: "",
			example: "Text formatting",
			group: "content",
		},
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(ACTION_GROUP_SIZES),
		},
		role: {
			type: "enum",
			default: "toolbar",
			group: "behaviour",
			options: enumOptions(ACTION_GROUP_ROLES),
		},
		vertical: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
		compact: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
		quiet: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
		justified: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
		showLabels: {
			type: "boolean",
			default: false,
			preview: true,
			group: "content",
		},
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "compact", values: { compact: true } },
		{ id: "quiet", values: { quiet: true } },
		{ id: "vertical", values: { vertical: true } },
		{ id: "justified", values: { justified: true } },
		{ id: "withText", values: { showLabels: true } },
		{ id: "withTextCompact", values: { showLabels: true, compact: true } },
	],
	slots: ["default"],
	sample: {
		imports: ["import { ActionButton } from 'simba/action-button'"],
		// the sample follows the demo: with the labels shown, a button keeps its text
		children: (values) =>
			[
				["TextBold", "Bold"],
				["TextItalic", "Italic"],
				["TextUnderline", "Underline"],
			].map(
				([icon, label]) =>
					`<ActionButton item icon='${icon}' label='${label}'${values.showLabels ? "" : " hideLabel"}>`,
			),
	},
	mods: [],
});
