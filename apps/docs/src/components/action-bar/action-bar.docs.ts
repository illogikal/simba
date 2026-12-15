import { defineDocs } from "../../docs/spec";

export const actionBarDocs = defineDocs({
	id: "action-bar",
	tag: "ActionBar",
	importFrom: "simba/action-bar",
	spectrum: {
		package: "@spectrum-css/actionbar",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-action-bar--docs",
	},
	props: {
		open: {
			type: "boolean",
			default: false,
			example: true,
			group: "state",
		},
		selection: {
			type: "string",
			default: "",
			example: "2 selected",
			group: "content",
		},
		label: {
			type: "string",
			default: "",
			example: "Bulk actions",
			group: "accessibility",
		},
		closeLabel: {
			type: "string",
			default: "Close",
			group: "accessibility",
		},
		emphasized: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
		sticky: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
		fixed: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
		flexible: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "emphasized", values: { emphasized: true } },
		{ id: "flexible", values: { flexible: true } },
		{ id: "closed", values: { open: false } },
	],
	slots: ["default"],
	sample: {
		imports: ["import { ActionGroup } from 'simba/action-group'", "import { ActionButton } from 'simba/action-button'"],
		children: [
			"<ActionGroup label='Bulk actions' quiet>",
			"\t<ActionButton item icon='Edit' label='Edit' hideLabel>",
			"\t<ActionButton item icon='Copy' label='Duplicate' hideLabel>",
			"\t<ActionButton item icon='Delete' label='Delete' hideLabel>",
		],
	},
	events: ["close"],
	mods: [],
});
