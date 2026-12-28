import { ACTION_GROUP_ROLES, ACTION_GROUP_SIZES, ACTION_GROUP_STATIC } from "simba/action-group";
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
		emphasized: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
		static: {
			type: "enum",
			default: "none",
			group: "appearance",
			options: enumOptions(ACTION_GROUP_STATIC),
		},
		iconOnly: {
			type: "boolean",
			default: false,
			group: "content",
		},
		tooltips: {
			type: "boolean",
			default: true,
			group: "behaviour",
		},
		overflow: {
			type: "boolean",
			default: false,
			group: "behaviour",
		},
		moreLabel: {
			type: "string",
			default: "",
			group: "content",
		},
		disabled: {
			type: "boolean",
			default: false,
			group: "state",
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
		// in a narrow space (the demo is held to 200px with overflow on): what doesn't fit folds
		{ id: "overflow", values: { showLabels: true, overflow: true } },
	],
	// static white wants a dark background under it, static black a light one
	stage: (values) => (values.static === "white" ? "dark" : values.static === "black" ? "light" : "default"),
	slots: ["default"],
	sample: {
		imports: ["import { ActionButton } from 'simba/action-button'"],
		// The sample follows the demo, down to the first button being selected and the buttons
		// taking their size from the group the way an app's would. Quiet, emphasized, static,
		// disabled and icon-only come from the group itself, so the buttons don't repeat them.
		//
		// Every flag is written `=yes`. A bare attribute sets no store field, so `<ActionButton
		// item>` is a button the group cannot shape — code that reads as if it works and does
		// not. The playground's own parser reads a bare flag as true, which would hide that.
		children: (values) =>
			[
				["TextBold", "Bold"],
				["TextItalic", "Italic"],
				["TextUnderline", "Underline"],
			].map(([icon, label], index) => {
				const attrs = [`item=yes`, `icon='${icon}'`, `label='${label}'`];
				if (!values.showLabels && !values.iconOnly) attrs.push("hideLabel=yes");
				if (index === 0) attrs.push("selected=yes");
				if (values.size && values.size !== "M") attrs.push(`size='${values.size}'`);
				return `<ActionButton ${attrs.join(" ")}>`;
			}),
	},
});
