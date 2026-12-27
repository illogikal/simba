// The words the docs site shows for <color-wheel>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Color wheel",
	description:
		"The ring that picks a hue, with room in the middle for a color area to pick the rest. The two together are a whole color picker.",
	props: {
		color: {
			description: "The color, both ways: set it and the control moves there; move the control and it is rewritten.",
		},
		hue: {
			description: "Where the handle sits on the ring, 0 to 360.",
		},
		size: {
			description: "How wide the whole wheel is drawn, as CSS writes it.",
		},
		thickness: {
			description: "How thick the ring is. What is left in the middle is for a color area.",
		},
		disabled: {
			description: "The ring cannot be dragged and is skipped by the keyboard.",
		},
		withArea: {
			description:
				"Puts a color area in the hole in the middle. A control for this demo, not a prop of the wheel: an app nests one itself.",
		},
		colorSpace: {
			description: "Which space the ring is drawn in. Either perceptual space holds its hues at one lightness.",
		},
		format: {
			description: "How the picked color is written when it leaves: hex, rgb(), hsl() or oklch().",
		},
		validation: {
			description: "Whether what the field holds has been checked, and how it came out.",
		},
		helpText: {
			description: "The words underneath, for what the label cannot say on its own.",
		},
		errorText: {
			description: "What to say there instead while it is invalid.",
		},
	},
	presets: {
		default: "Default",
		withArea: "With a color area",
		oklch: "OKLCH",
		okhsv: "OKHSV",
		thick: "A thicker ring",
		disabled: "Disabled",
	},
	slots: {
		default: "What sits in the hole in the middle, usually a color area.",
	},
};
