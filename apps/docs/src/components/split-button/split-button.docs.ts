import {
	SPLIT_BUTTON_SIDES,
	SPLIT_BUTTON_SIZES,
	SPLIT_BUTTON_TREATMENTS,
	SPLIT_BUTTON_VARIANTS,
} from "simba/split-button";
import { defineDocs, enumOptions } from "../../docs/spec";

export const splitButtonDocs = defineDocs({
	id: "split-button",
	tag: "SplitButton",
	importFrom: "simba/split-button",
	// Spectrum's own package for this one is from before its tokens, so the join is drawn from
	// simba's: there is no `spectrum.package` to point at.
	props: {
		label: { type: "string", default: "", example: "Save", group: "content" },
		icon: { type: "string", default: "", group: "content" },
		variant: {
			type: "enum",
			default: "accent",
			group: "appearance",
			options: enumOptions(SPLIT_BUTTON_VARIANTS),
		},
		treatment: {
			type: "enum",
			default: "fill",
			group: "appearance",
			options: enumOptions(SPLIT_BUTTON_TREATMENTS),
		},
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(SPLIT_BUTTON_SIZES) },
		side: { type: "enum", default: "right", group: "appearance", options: enumOptions(SPLIT_BUTTON_SIDES) },
		open: { type: "boolean", default: false, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
		actionDisabled: { type: "boolean", default: false, group: "state" },
		menuLabel: { type: "string", default: "Show options", group: "content" },
	},
	// No preset opens its list: a popover is in the top layer, so one left open would sit over
	// the presets beside it and take their presses.
	presets: [
		{ id: "default", values: { label: "Save" } },
		{ id: "secondary", values: { label: "Export", variant: "secondary", treatment: "outline" } },
		{ id: "left", values: { label: "Save", side: "left" } },
		{ id: "actionOff", values: { label: "Save", actionDisabled: true } },
		{ id: "disabled", values: { label: "Save", disabled: true } },
	],
	sample: {
		imports: ["import { Menu, MenuItem } from 'simba/menu'"],
		children: [
			"<Menu>",
			"\t<MenuItem label='Save a copy' value='copy'>",
			"\t<MenuItem label='Save as template' value='template'>",
		],
	},
	binding: {
		code: ["def chose e", "\t# the row that was picked in the list", "\tsaveAs(e.detail.value)"],
		attribute: "@select=chose",
	},
	events: ["action", "select", "open"],
	slots: ["default"],
	mods: ["--mod-button-background-color-default", "--mod-button-border-color-default"],
});
