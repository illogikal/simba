import { HIGHLIGHT_TEXT_COLORS, HIGHLIGHT_TEXT_TREATMENTS } from "simba/highlight-text";
import { defineDocs, enumOptions } from "../../docs/spec";

export const highlightTextDocs = defineDocs({
	id: "highlight-text",
	tag: "HighlightText",
	importFrom: "simba/highlight-text",
	props: {
		label: {
			type: "string",
			default: "",
			example: "the part that matters",
			content: true,
			group: "content",
		},
		color: {
			type: "enum",
			default: "yellow",
			group: "appearance",
			options: enumOptions(HIGHLIGHT_TEXT_COLORS),
		},
		customColor: {
			type: "string",
			default: "",
			group: "appearance",
		},
		treatment: {
			type: "enum",
			default: "marker",
			group: "appearance",
			options: enumOptions(HIGHLIGHT_TEXT_TREATMENTS),
		},
		weight: {
			type: "number",
			default: 0.5,
			min: 0,
			max: 1,
			step: 0.05,
			group: "appearance",
		},
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "underline", values: { treatment: "underline", color: "blue" } },
		{ id: "full", values: { treatment: "full", color: "green" } },
		{ id: "thin", values: { weight: 0.25, color: "magenta" } },
		{ id: "aColourOfYourOwn", values: { customColor: "rgb(0 0 0 / 0.12)" } },
	],
	slots: ["default"],
	mods: [],
});
