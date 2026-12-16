import { CARD_CONTAINER_GAPS } from "simba/card-container";
import { defineDocs, enumOptions } from "../../docs/spec";

export const cardContainerDocs = defineDocs({
	id: "card-container",
	tag: "CardContainer",
	importFrom: "simba/card-container",
	props: {
		gap: { type: "enum", default: "M", group: "appearance", options: enumOptions(CARD_CONTAINER_GAPS) },
		minCardWidth: { type: "number", default: 240, group: "appearance" },
		scrolls: { type: "boolean", default: false, group: "appearance" },
		padded: { type: "boolean", default: false, group: "appearance" },
		label: { type: "string", default: "", example: "Recent files", group: "accessibility" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "wide", values: { minCardWidth: 320, gap: "L" } },
		{ id: "scrolls", values: { scrolls: true } },
		{ id: "padded", values: { padded: true } },
	],
	slots: ["default"],
	sample: {
		imports: ["import { Card } from 'simba/card'"],
		children: ["<Card title='One'>", "<Card title='Two'>", "<Card title='Three'>"],
	},
	mods: [],
});
