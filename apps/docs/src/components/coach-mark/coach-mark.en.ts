// The words the docs site shows for <coach-mark>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Coach mark",
	description:
		"The card a product tour stops at: a heading, a picture, a few words about one thing on the page, and the buttons that move the tour along.",
	props: {
		title: {
			description: "The heading: the one thing this stop of the tour is about.",
		},
		step: {
			description: "Which stop this is. Shown only alongside the total.",
		},
		steps: {
			description: "How many stops the tour has. Shown only alongside the current one.",
		},
		image: {
			description: "A picture or short video above the words, as a URL.",
		},
		imageAlt: {
			description: "What the picture shows, for anyone who cannot see it.",
		},
		mobile: {
			description: "Narrow layout: the buttons stretch and the menu moves, as Spectrum draws it on a phone.",
		},
		open: {
			description: "Whether the card is up. A tour stop appears when the tour reaches it and goes away again.",
		},
		placement: {
			description:
				"With an anchor (the element it is about), which side of it the card goes. It flips to the other side when there is no room.",
		},
		anchored: {
			description:
				"Point the mark at a coach indicator, as a tour does: the card goes into the top layer beside it. Not a prop of the mark: in code, pass the element as anchor.",
		},
	},
	presets: {
		default: "Default",
		withImage: "With a picture",
		alone: "On its own",
		mobile: "Narrow",
		shut: "Shut",
		pointing: "Pointing at something",
	},
	slots: {
		menu: "A menu beside the heading, to leave or skip the tour.",
		footer: "The buttons that move the tour along.",
		default: "What this stop of the tour says.",
	},
	demo: {
		body: "Narrow a long list down to what you were looking for.",
		previous: "Previous",
		next: "Next",
		show: "Show the tip",
		hide: "Hide the tip",
	},
};
