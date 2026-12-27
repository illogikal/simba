// The words the docs site shows for <meter>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Meter",
	description:
		"A bar showing how much of something is left or used up — storage, a quota, a battery — in a color that says whether that is fine or not.",
	props: {
		ownColor: {
			description:
				"A color of the page's own for the fill, in place of the variant's. A meter whose color means something should use a variant instead.",
		},
		label: {
			description: "What is being measured. A meter without one is a bar nobody can read.",
		},
		value: {
			description: "Where the bar is filled to, between the smallest and largest it can show.",
		},
		min: {
			description: "The number the bar is empty at.",
		},
		max: {
			description: "The number the bar is full at.",
		},
		variant: {
			description: "What the number means: nothing in particular, plenty left, getting tight, or run out.",
		},
		size: {
			description: "How thick the bar is.",
		},
		showValue: {
			description: "Draw how far along it is at the end of the label line.",
		},
		valueLabel: {
			description: "The words for the value, where a percentage is not what the number means.",
		},
		sideLabel: {
			description: "Put the label beside the bar rather than above it.",
		},
		fullWidth: {
			description: "Stretch the bar across whatever width it is given, instead of Spectrum's fixed one.",
		},
		staticWhite: {
			description: "White whatever the theme says, for a meter on a picture or a colored panel.",
		},
	},
	presets: {
		ownColor: "A color of its own",
		default: "Default",
		gettingTight: "Getting tight",
		full: "Run out",
		plenty: "Plenty left",
		small: "Small, label beside",
		acrossTheRow: "Across the row",
	},
	slots: {
		default: "The label's words, when they are not given as `label`.",
	},
};
