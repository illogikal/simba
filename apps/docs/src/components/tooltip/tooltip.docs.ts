import { TOOLTIP_ALIGNMENTS, TOOLTIP_PLACEMENTS, TOOLTIP_VARIANTS } from "simba/tooltip";
import { defineDocs, enumOptions } from "../../docs/spec";

export const tooltipDocs = defineDocs({
	id: "tooltip",
	tag: "Tooltip",
	importFrom: "simba/tooltip",
	spectrum: {
		package: "@spectrum-css/tooltip",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-tooltip--docs",
	},
	props: {
		label: { type: "string", default: "", example: "Copy the link", group: "content" },
		variant: { type: "enum", default: "neutral", group: "appearance", options: enumOptions(TOOLTIP_VARIANTS) },
		color: { type: "color", default: "", group: "appearance" },
		placement: { type: "enum", default: "top", group: "appearance", options: enumOptions(TOOLTIP_PLACEMENTS) },
		alignment: { type: "enum", default: "center", group: "appearance", options: enumOptions(TOOLTIP_ALIGNMENTS) },
		tip: { type: "boolean", default: true, group: "appearance" },
		delay: { type: "number", default: 500, min: 0, max: 2000, step: 50, group: "behaviour" },
		disabled: { type: "boolean", default: false, group: "state" },
		open: { type: "boolean", default: false, group: "state" },
		shortcut: { type: "string", default: "", group: "content" },
	},
	presets: [
		{ id: "default", values: { label: "Copy the link" } },
		{ id: "open", values: { label: "Copy the link", open: true } },
		{ id: "below", values: { label: "Copy the link", open: true, placement: "bottom" } },
		{ id: "beside", values: { label: "Copy the link", open: true, placement: "end" } },
		{ id: "info", values: { label: "Links last a week", open: true, variant: "info" } },
		{ id: "positive", values: { label: "Link copied", open: true, variant: "positive" } },
		{ id: "negative", values: { label: "Couldn't copy the link", open: true, variant: "negative" } },
		{ id: "notice", values: { label: "Links expire tomorrow", open: true, variant: "notice" } },
		{ id: "purple", values: { label: "Copy the link", open: true, variant: "purple" } },
		{ id: "yellow", values: { label: "Copy the link", open: true, variant: "yellow" } },
		{ id: "accent", values: { label: "New: links last a week", open: true, variant: "accent" } },
		{ id: "clear", values: { label: "Copy the link", open: true, variant: "clear" } },
		{ id: "custom", values: { label: "Copy the link", open: true, color: "#ffd84d" } },
		{ id: "shortcut", values: { label: "Copy the link", open: true, shortcut: "⌘C" } },
	],
	slots: ["default"],
	sample: {
		imports: ["import { ActionButton } from 'simba/action-button'"],
		children: ["<ActionButton icon='Link' label='Copy the link' hideLabel=yes>"],
	},
});
