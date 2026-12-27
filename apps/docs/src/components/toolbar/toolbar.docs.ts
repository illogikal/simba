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
		shortcuts: { type: "string", default: "", group: "behaviour" },
	},
	presets: [
		{ id: "default", values: { label: "Formatting" } },
		{ id: "plainTabbing", values: { label: "Formatting", plainTabbing: true } },
		{ id: "small", values: { label: "Formatting", size: "S" } },
		{ id: "overflow", values: { label: "Formatting", overflow: true } },
		{ id: "shortcuts", values: { label: "Formatting", shortcuts: "mod+b=bold, mod+i=italic, mod+u=underline" } },
	],
	slots: ["default"],
	sample: {
		imports: ["import { ActionButton } from 'simba/action-button'", "import { Tooltip } from 'simba/tooltip'"],
		// each icon-only button in a tooltip, which is where a shortcut is shown
		children: [
			"<Tooltip label='Bold'>",
			"\t<ActionButton icon='TextBold' label='Bold' hideLabel quiet data-action='bold'>",
			"<Tooltip label='Italic'>",
			"\t<ActionButton icon='TextItalic' label='Italic' hideLabel quiet data-action='italic'>",
			"<Tooltip label='Underline'>",
			"\t<ActionButton icon='TextUnderline' label='Underline' hideLabel quiet data-action='underline'>",
		],
	},
});
