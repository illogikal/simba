// The words the docs site shows for <gallery-card>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Gallery card",
	description: "A card that is mostly its picture, for a wall of them: photographs, templates, covers.",
	props: {
		title: {
			description: "The card's name, under the picture.",
		},
		subtitle: {
			description: "A second line under the name.",
		},
		description: {
			description: "A line or two about what the picture shows.",
		},
		coverPhoto: {
			description: "The picture the card is mostly made of.",
		},
		ratio: {
			description: "How tall the picture stands against its width, as a CSS ratio.",
		},
		selection: {
			description: "How picking the card is shown: a mark in the corner, a number for the order, a tint, or nothing.",
		},
		selected: {
			description: "The card is picked.",
		},
		order: {
			description: "Where this card comes in the picked order, with ordered selection. 0 leaves the ring empty.",
		},
	},
	presets: {
		default: "Default",
		wide: "Wide",
		ordered: "Numbered",
		checkbox: "Picked, with a mark",
	},
	slots: {
		preview: "The picture, in place of a cover photo.",
		actions: "Buttons beside the title.",
		default: "Anything else, under the body.",
	},
};
