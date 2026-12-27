// The words the docs site shows for <swatch-group>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Swatch group",
	description:
		"Multiple swatches laid out in a grid, wrapping onto the next line as they run out of room. The group is one tab stop, and the arrow keys move between the swatches inside it.",
	props: {
		colors: {
			description: "The colors, one per line or separated by commas, in any form CSS takes.",
		},
		label: {
			description: "What the group is of, read out with it.",
		},
		size: {
			description: "Size of every swatch in the group.",
		},
		density: {
			description:
				"How much room there is between them. A tight grid reads as one surface of color; a loose one as separate things to choose from.",
		},
		selection: {
			description: "Whether colors can be picked, and how many at once.",
		},
		selected: {
			description: "Which colors are picked, by the same names as the colors.",
		},
		border: {
			description: "The outline every swatch in the group is drawn with.",
		},
		rounding: {
			description: "How round the corners of every swatch are.",
		},
		disabled: {
			description: "Greys the whole group out.",
		},
		active: {
			description: "Which swatch the arrow keys are on.",
		},
	},
	presets: {
		default: "Default",
		picked: "One picked",
		compact: "Tightly packed",
		multiple: "Multiple",
		round: "Fully round",
		disabled: "Disabled",
	},
	slots: {
		default: "`<Swatch>` children, in place of the colors in colors.",
	},
	events: {
		change: "When a color is picked or unpicked, with everything now picked.",
	},
};
