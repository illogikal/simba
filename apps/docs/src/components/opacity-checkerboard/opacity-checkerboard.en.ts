// The words the docs site shows for <opacity-checkerboard>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Opacity checkerboard",
	description: "Spectrum's grey squares behind whatever is transparent, so transparent can be told from white.",
	props: {
		position: {
			description:
				"Where the squares start, as a CSS background position. Two checkerboards side by side line up when they share it. Empty is left top.",
		},
		size: {
			description: "The side of one square, as a CSS length. Empty is Spectrum's own.",
		},
	},
	presets: {
		default: "Default",
		small: "Small squares",
		shifted: "Shifted",
	},
	slots: {
		default: "What lies over the pattern.",
	},
	demo: {
		leaf: "A cut-out leaf",
	},
};
