// The words the docs site shows for <highlight-text>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Highlight text",
	description:
		"A marker pen: words with a stripe of color behind them. The color is decoration, so nothing about it is read out.",
	props: {
		label: {
			description: "The words to mark.",
		},
		color: {
			description: "Which Spectrum color the marker is.",
		},
		ownColor: {
			description: "Any CSS color, which wins over the one above.",
		},
		treatment: {
			description: "A stripe across the words, the whole line filled, or a thick line under them.",
		},
		weight: {
			description: "How deep the stripe is, as a share of the line. 1 is the whole line.",
		},
	},
	presets: {
		default: "Default",
		underline: "Underline",
		full: "The whole line",
		thin: "A thin stripe",
		aColorOfYourOwn: "A color of your own",
	},
	demo: {
		fromTheSlot: "in the slot",
		fromTheStore: "from the store",
	},
	slots: {
		default: "The words to mark, when they are not given as `label`.",
	},
};
