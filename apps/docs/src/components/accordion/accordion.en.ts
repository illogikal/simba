// The words the docs site shows for <accordion>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Accordion",
	description:
		"A stack of sections, each a heading you press and what it hides. The sections are its children, and each keeps its own open state.",
	props: {
		size: {
			description: "Size of the headings and the room they take.",
		},
		density: {
			description: "How much room each heading takes. Regular is Spectrum's own.",
		},
		single: {
			description: "Opening one section shuts the others, for a list where one thing is read at a time.",
		},
		disabled: {
			description: "Takes every section out of use. A section can also be disabled on its own.",
		},
	},
	presets: {
		default: "Default",
		single: "Single",
		compact: "Compact",
		spacious: "Spacious",
		disabled: "Disabled",
	},
	demo: {
		shippingLabel: "Shipping",
		shipping: "Arrives in three days, or the next day if you ask at the till.",
		returnsLabel: "Returns",
		returns: "Thirty days, no questions, as long as it comes back in its box.",
		warrantyLabel: "Warranty",
		warranty: "Two years from the day it ships, parts and labour.",
	},
	slots: {
		default: "The sections, as `<AccordionItem>` children.",
	},
};
