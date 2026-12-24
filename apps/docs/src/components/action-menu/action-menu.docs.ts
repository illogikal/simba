import { ACTION_MENU_ALIGNMENTS, ACTION_MENU_PLACEMENTS, ACTION_MENU_SIZES } from "simba/action-menu";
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
		placement: {
			type: "enum",
			default: "bottom",
			group: "appearance",
			options: enumOptions(ACTION_MENU_PLACEMENTS),
		},
		alignment: {
			type: "enum",
			default: "start",
			group: "appearance",
			options: enumOptions(ACTION_MENU_ALIGNMENTS),
		},
		tip: {
			type: "boolean",
			default: false,
			group: "appearance",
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
		{ id: "tip", values: { open: true, tip: true, placement: "end", alignment: "center" } },
		{ id: "quiet", values: { quiet: true } },
		{ id: "disabled", values: { disabled: true } },
	],
	slots: ["default"],
	sample: {
		imports: ["import { ActionMenuItem } from 'simba/action-menu'"],
		children: [
			"<ActionMenuItem label='Rename'>",
			"<ActionMenuItem label='Duplicate' value='copy'>",
			"<ActionMenuItem label='Sort by name' value='name' selected=(sort == 'name')>",
			"<ActionMenuItem label='Sort by date' value='date' selected=(sort == 'date')>",
			"<ActionMenuItem label='Show rulers' value='rulers' checkable selected=rulers>",
			"<ActionMenuItem label='Delete' disabled>",
		],
	},
	// The rows of an action menu are the page's own: the menu reports the pick and leaves the
	// ticks alone, so a page that shows a choice or a setting moves them itself. (A list that
	// keeps its own selection is a <Menu> with selection='single' or 'multiple'.)
	binding: {
		code: [
			"let sort = 'name'",
			"let rulers = yes",
			"",
			"def pickRow e",
			"\tconst value = e.detail.value",
			"\tif value == 'name' or value == 'date'",
			"\t\tsort = value",
			"\telif value == 'rulers'",
			"\t\trulers = !rulers",
		],
		attribute: "@select=pickRow",
	},
});
