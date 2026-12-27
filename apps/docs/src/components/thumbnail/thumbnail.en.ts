// The words the docs site shows for <thumbnail>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Thumbnail",
	description:
		"A small square preview of an image, a layer or a color. A picture with transparency shows a checkerboard through it, so transparent can be told from white.",
	props: {
		src: {
			description: "Address of the picture.",
		},
		alt: {
			description:
				"What the picture shows, for a reader who can't see it. Empty marks it as decoration, which is right when a label beside it already says the same.",
		},
		size: {
			description: "Spectrum's thumbnail size, 50 to 1000. Any number is drawn at the nearest one.",
		},
		cover: {
			description: "The picture fills the square and is cropped, rather than fitting inside it.",
		},
		layer: {
			description: "Drawn as a layer in a layers panel, with a frame and a selected state.",
		},
		background: {
			description: "A color behind the picture, in place of the checkerboard.",
		},
		selected: {
			description: "Marked as the chosen one, for a layer.",
		},
		disabled: {
			description: "Dimmed: shown, but not available.",
		},
	},
	presets: {
		selected: "Selected",
		default: "Default",
		transparent: "With transparency",
		cover: "Cropped to fill",
		background: "On a color",
		layer: "A selected layer",
		large: "Large",
		disabled: "Disabled",
	},
};
