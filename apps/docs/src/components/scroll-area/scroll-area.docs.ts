import { SCROLL_AREA_DIRECTIONS } from "simba/scroll-area";
import { defineDocs, enumOptions } from "../../docs/spec";

export const scrollAreaDocs = defineDocs({
	id: "scroll-area",
	tag: "ScrollArea",
	importFrom: "simba/scroll-area",
	props: {
		direction: { type: "enum", default: "vertical", group: "appearance", options: enumOptions(SCROLL_AREA_DIRECTIONS) },
		maxHeight: { type: "string", default: "", example: "160", group: "appearance" },
		label: { type: "string", default: "", example: "Messages", group: "accessibility" },
		contain: { type: "boolean", default: true, group: "behaviour" },
	},
	presets: [
		{ id: "default", values: { maxHeight: "160", label: "Messages" } },
		{ id: "horizontal", values: { direction: "horizontal", label: "Steps" } },
	],
	slots: ["default"],
	sample: { children: ["<p> 'Row 1'", "<p> 'Row 2'", "<p> '…'"] },
});
