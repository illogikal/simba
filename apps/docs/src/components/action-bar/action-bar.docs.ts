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
		// The sample follows the demo: the group carries the bar's own label, and on an
		// emphasized bar the buttons are static white, because the theme's content color is
		// unreadable on a bar that is a color of its own.
		//
		// Every flag is written `=yes`. A bare attribute sets no store field, so `<ActionGroup
		// quiet>` is not a quiet group — code that reads as if it works and does not.
		children: (values) => {
			const label = typeof values.label === "string" && values.label ? values.label : "Bulk actions";
			const statik = values.emphasized ? " static='white'" : "";
			return [
				`<ActionGroup label='${label}' quiet=yes overflow=yes>`,
				...[
					["Edit", "Edit"],
					["Copy", "Duplicate"],
					["Delete", "Delete"],
				].map(([icon, text]) => `\t<ActionButton item=yes icon='${icon}' label='${text}' hideLabel=yes${statik}>`),
			];
		},
	},
	events: ["close"],
});
