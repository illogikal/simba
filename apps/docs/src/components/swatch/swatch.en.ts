// The words the docs site shows for <swatch>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Swatch",
	description:
		"One color, or one image, as a small block the reader can pick. It is a button, because picking a color is doing something, and it says what the color is called rather than leaving a screen reader with an unnamed square.",
	props: {
		color: {
			description: "The color it shows, in any form CSS takes.",
		},
		image: {
			description: "An image in place of a color, for a pattern or a photo. A swatch shows one or the other.",
		},
		label: {
			description: "What the color is called, read out in place of the value.",
		},
		size: {
			description: "Size of the swatch.",
		},
		shape: {
			description: "A square, or a rectangle where it stands beside a name as a row in a list.",
		},
		rounding: {
			description: "How round its corners are.",
		},
		border: {
			description:
				"The outline around it. A light one is for a dark background; none at all is for a grid where every edge is another swatch.",
		},
		selected: {
			description: "Draws it as picked.",
		},
		nothing: {
			description: "No color at all, which is drawn as a slash.",
		},
		mixed: {
			description: "Multiple things are picked and they are not all the same color, which is drawn as a dash.",
		},
		disabled: {
			description: "Greys it out and does nothing when pressed.",
		},
		value: {
			description: "What it stands for, where the color shown is not the thing itself.",
		},
	},
	presets: {
		default: "Default",
		selected: "Picked",
		rectangle: "A rectangle",
		round: "Fully round",
		lightBorder: "Light outline",
		nothing: "No color",
		mixed: "Multiple colors",
		disabled: "Disabled",
	},
	events: {
		click: "When it is pressed, with what it stands for.",
	},
};
