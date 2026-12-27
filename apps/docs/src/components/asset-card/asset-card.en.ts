// The words the docs site shows for <asset-card>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Asset card",
	description:
		"One thing in a gallery: its picture, its name, and whatever is worth saying about it. A card that can be picked is a control — it says it was picked and leaves what that means to the app.",
	props: {
		title: {
			description: "The name of the thing.",
		},
		detail: {
			description: "The small text beside the name: a file type, a size, a date.",
		},
		content: {
			description: "A line or two under the header. Children replace it.",
		},
		kind: {
			description: "What the asset stands for when there is no picture: a file or a folder.",
		},
		src: {
			description: "The picture.",
		},
		selection: {
			description:
				"How picking the card is shown: a mark in the corner, a number in the picked order, or only a tint with the picture drawn in a little.",
		},
		selected: {
			description: "Whether this card is picked.",
		},
		order: {
			description: "Where this card comes in the picked order, for the numbered kind. 0 is unnumbered.",
		},
		dropTarget: {
			description: "Something is being dragged onto the card.",
		},
	},
	presets: {
		default: "Default",
		checkbox: "Picked, with a mark",
		ordered: "Picked, numbered",
		highlight: "Picked, highlighted",
		folder: "Folder",
	},
	slots: {
		default: "What is said about the thing, in place of the text.",
	},
	events: {
		select: "The card was picked or unpicked. The detail is the new state.",
	},
};
