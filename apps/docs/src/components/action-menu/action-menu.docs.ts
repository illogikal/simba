import { ACTION_MENU_ALIGNMENTS, ACTION_MENU_SIZES } from "simba/action-menu";
import { defineDocs, enumOptions } from "../../docs/spec";

export const actionMenuDocs = defineDocs({
	id: "action-menu",
	tag: "ActionMenu",
	importFrom: "simba/action-menu",
	spectrum: {
		package: "@spectrum-css/menu",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-action-menu--docs",
	},
	props: {
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(ACTION_MENU_SIZES),
		},
		label: {
			type: "string",
			default: "More actions",
			example: "File options",
			group: "accessibility",
		},
		icon: {
			type: "string",
			default: "More",
			example: "More",
			group: "content",
		},
		alignment: {
			type: "enum",
			default: "start",
			group: "appearance",
			options: enumOptions(ACTION_MENU_ALIGNMENTS),
		},
		quiet: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
		disabled: {
			type: "boolean",
			default: false,
			group: "state",
		},
		open: {
			type: "boolean",
			default: false,
			group: "state",
		},
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "open", values: { open: true } },
		{ id: "quiet", values: { quiet: true } },
		{ id: "disabled", values: { disabled: true } },
	],
	slots: ["default"],
	sample: {
		imports: ["import { ActionMenuItem } from 'simba/action-menu'"],
		children: [
			"<ActionMenuItem label='Rename'>",
			"<ActionMenuItem label='Duplicate' value='copy'>",
			"<ActionMenuItem label='Show rulers' selected>",
			"<ActionMenuItem label='Delete' disabled>",
		],
	},
	mods: [],
});
