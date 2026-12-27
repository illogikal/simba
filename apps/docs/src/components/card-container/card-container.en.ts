// The words the docs site shows for <card-container>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Card container",
	description:
		"The grid a set of cards sits in. It fits as many across as the room allows and never draws one too narrow.",
	props: {
		gap: {
			description: "How much air between the cards.",
		},
		minCardWidth: {
			description: "The narrowest a card may be drawn before the grid drops a column.",
		},
		scrolls: {
			description: "One row that scrolls sideways, rather than a grid that wraps.",
		},
		padded: {
			description: "Room around the whole set, the same size as the gap.",
		},
		label: {
			description: "What the set is, read out before it.",
		},
	},
	presets: {
		default: "Default",
		wide: "Wide cards",
		scrolls: "Scrolling row",
		padded: "Padded",
	},
	slots: {
		default: "The cards.",
	},
	demo: {
		report: "Quarterly report",
		photos: "Photos",
		notes: "Meeting notes",
		budget: "Budget",
	},
};
