import { CARD_ORIENTATIONS, CARD_VARIANTS } from "simba/card";
import { defineDocs, enumOptions } from "../../docs/spec";

export const cardDocs = defineDocs({
	id: "card",
	tag: "Card",
	importFrom: "simba/card",
	spectrum: {
		package: "@spectrum-css/card",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-card--docs",
	},
	props: {
		title: { type: "string", default: "", example: "Quarterly report", group: "content" },
		subtitle: { type: "string", default: "", example: "PDF \u00b7 2.4 MB", group: "content" },
		description: {
			type: "string",
			default: "",
			example: "Revenue, costs and headcount for the quarter.",
			group: "content",
		},
		coverPhoto: { type: "string", default: "", example: "", group: "content" },
		footer: { type: "string", default: "", example: "Updated yesterday", group: "content" },
		variant: { type: "enum", default: "standard", group: "appearance", options: enumOptions(CARD_VARIANTS) },
		orientation: { type: "enum", default: "vertical", group: "appearance", options: enumOptions(CARD_ORIENTATIONS) },
		selectable: { type: "boolean", default: false, group: "state" },
		selected: { type: "boolean", default: false, group: "state" },
		dropTarget: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "quiet", values: { variant: "quiet" } },
		{ id: "horizontal", values: { orientation: "horizontal" } },
		{ id: "selectable", values: { selectable: true, selected: true } },
	],
	slots: ["preview", "actions", "default"],
	sample: {
		imports: ["import { Button } from 'simba/button'"],
		children: ["<Button treatment='outline' label='Open'>"],
	},
	mods: [],
});
