import { TOOLBAR_SIZES } from "simba/toolbar";
import { defineDocs, enumOptions } from "../../docs/spec";
import { SPACING_SUGGESTIONS } from "../flex/flex.docs";

export const toolbarDocs = defineDocs({
	id: "toolbar",
	tag: "Toolbar",
	importFrom: "simba/toolbar",
	props: {
		label: { type: "string", default: "", example: "Formatting", group: "accessibility" },
		wrap: { type: "boolean", default: true, group: "appearance" },
		gap: { type: "string", default: "100", group: "appearance", suggestions: SPACING_SUGGESTIONS },
		plainTabbing: { type: "boolean", default: false, group: "behaviour" },
		size: { type: "enum", default: "auto", example: "S", group: "appearance", options: enumOptions(TOOLBAR_SIZES) },
		overflow: { type: "boolean", default: false, group: "behaviour" },
		moreLabel: { type: "string", default: "More", group: "accessibility" },
	},
	presets: [
		{ id: "default", values: { label: "Formatting" } },
		{ id: "plainTabbing", values: { label: "Formatting", plainTabbing: true } },
		{ id: "small", values: { label: "Formatting", size: "S" } },
		{ id: "overflow", values: { label: "Formatting", overflow: true } },
	],
	slots: ["default"],
	sample: {
		imports: ["import { ActionButton } from 'simba/action-button'"],
		children: [
			"<ActionButton icon='TextBold' label='Bold' hideLabel quiet>",
			"<ActionButton icon='TextItalic' label='Italic' hideLabel quiet>",
			"<ActionButton icon='TextUnderline' label='Underline' hideLabel quiet>",
		],
	},
});
