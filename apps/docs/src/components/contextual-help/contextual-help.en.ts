// The words the docs site shows for <contextual-help>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Contextual help",
	description:
		"A small quiet button beside a field or a heading that opens a few words about it, and perhaps a link to the rest. For a sentence or two: a form, or anything to fill in, wants a Popover of its own.",
	props: {
		icon: {
			description: "Info, for something worth knowing about the thing beside it, or help, for how to use it.",
		},
		heading: {
			description: "The title at the top of the card, which also names it for screen readers.",
		},
		body: {
			description: "The words under the heading. Children replace them, for more than a sentence or two.",
		},
		linkLabel: {
			description: "The words of a link at the end, to where the whole story is.",
		},
		linkHref: {
			description: "Where that link goes. The link shows only with both.",
		},
		placement: {
			description: "Which side of the button the card opens on.",
		},
		alignment: {
			description: "Where the card lines up along that side.",
		},
		label: {
			description: "What the button is called for screen readers. Empty is “Information” or “Help”, by the icon.",
		},
		open: {
			description: "Whether the card is showing. Escape or a press outside shuts it.",
		},
	},
	presets: {
		default: "Default",
		open: "Open",
		withLink: "With a link",
		above: "Above",
	},
	events: {
		open: "The card opened or shut; the detail is true when it opened.",
	},
	slots: {
		default: "The words under the heading, in place of body.",
	},
	demo: {
		label: "Permissions",
	},
};
