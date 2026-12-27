// The words the docs site shows for <card>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Card",
	description:
		"A thing on a page — a file, a project, a person — with its picture, its name and a line or two about it.",
	props: {
		title: {
			description: "The card's name, the first line of words it carries.",
		},
		subtitle: {
			description: "A second line under the name: a kind, a size, a date.",
		},
		description: {
			description: "A line or two about the thing the card stands for.",
		},
		coverPhoto: {
			description: "The picture across the top, or down the side when the card lies horizontal.",
		},
		footer: {
			description: "The small print under the body. Left out on a card lying horizontal, as Spectrum draws it.",
		},
		quiet: {
			description: "No border, for a grid of cards on a page that is already a surface.",
		},
		orientation: {
			description: "Vertical, with the picture above the words, or horizontal with it beside them.",
		},
		selectable: {
			description: "The card can be picked: it answers a click and the Enter key, and says what it is.",
		},
		selected: {
			description: "The card is picked.",
		},
		dropTarget: {
			description: "Something is being dragged over the card.",
		},
		href: {
			description:
				"Where the card goes. The whole card becomes a link whose name is the title; a selectable card leaves it alone.",
		},
		headingLevel: {
			description:
				"Makes the title a heading of this level, 2 to 6, so the cards sit in the page's outline. 0 keeps it plain text.",
		},
	},
	presets: {
		default: "Default",
		quiet: "Quiet",
		horizontal: "Horizontal",
		selectable: "Picked",
		link: "A link",
	},
	slots: {
		preview: "The picture, in place of a cover photo.",
		actions: "Buttons beside the title.",
		default: "Anything else, under the body.",
	},
};
