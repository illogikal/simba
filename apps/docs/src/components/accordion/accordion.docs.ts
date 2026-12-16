import { ACCORDION_DENSITIES, ACCORDION_SIZES } from "simba/accordion";
import { defineDocs, enumOptions } from "../../docs/spec";

export const accordionDocs = defineDocs({
	id: "accordion",
	tag: "Accordion",
	importFrom: "simba/accordion",
	spectrum: {
		package: "@spectrum-css/accordion",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-accordion--docs",
	},
	props: {
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(ACCORDION_SIZES),
		},
		density: {
			type: "enum",
			default: "regular",
			group: "appearance",
			options: enumOptions(ACCORDION_DENSITIES),
		},
		single: {
			type: "boolean",
			default: false,
			group: "behaviour",
		},
		disabled: {
			type: "boolean",
			default: false,
			group: "state",
		},
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "single", values: { single: true } },
		{ id: "compact", values: { density: "compact", size: "S" } },
		{ id: "spacious", values: { density: "spacious", size: "L" } },
		{ id: "disabled", values: { disabled: true } },
	],
	slots: ["default"],
	sample: {
		imports: ["import { AccordionItem } from 'simba/accordion'"],
		children: [
			"<AccordionItem label='Shipping' expanded> 'Arrives in three days.'",
			"<AccordionItem label='Returns'> 'Thirty days, no questions.'",
			"<AccordionItem label='Warranty'> 'Two years from the day it ships.'",
		],
	},
	mods: [],
});
