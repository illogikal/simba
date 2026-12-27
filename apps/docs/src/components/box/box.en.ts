// The words the docs site shows for <box>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Box",
	description:
		"A surface to put things on: one of Spectrum's background layers, with room inside and, usually, an edge. Card adds a heading and actions; Well is the sunken frame.",
	props: {
		layer: {
			description:
				"Which of Spectrum's backgrounds paints it: the page (base), a panel on it (1), something on that (2), or none.",
		},
		padding: {
			description: "Room inside the edge: a Spectrum spacing number or any CSS spacing value.",
		},
		bordered: {
			description: "A line round the edge, in the gray Spectrum draws a card's.",
		},
		radius: {
			description: "How round the corners are.",
		},
		label: {
			description: "What the box holds, read out as the name of a region a screen reader can jump to.",
		},
	},
	slots: {
		default: "What the box holds.",
	},
	presets: {
		default: "Panel",
		layer2: "On a panel",
		elevated: "Elevated",
		region: "Named region",
	},
	demo: {
		text: "Anything at all can sit on a box.",
	},
};
