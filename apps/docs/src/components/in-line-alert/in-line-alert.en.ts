// The words the docs site shows for <in-line-alert>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "In-line alert",
	description:
		"A boxed message in the page itself, where the thing it is about is — not over the page like a dialog, and not off in a corner like a toast.",
	props: {
		ownColor: {
			description: "A color of the page's own for the border and the icon, in place of the variant's.",
		},
		footerButtons: {
			description: "Put two buttons of your own under the words, in place of the dismiss button.",
		},
		header: {
			description: "The line at the top, in bold.",
		},
		content: {
			description: "What it has to say.",
		},
		variant: {
			description:
				"What it is about: news, something that went well, something to watch, or something that went wrong.",
		},
		live: {
			description: "How a screen reader is told. Leave it at none for an alert that is on the page from the start.",
		},
		dismissible: {
			description: "Draw a button under the words that takes the alert off the page.",
		},
		dismissLabel: {
			description: "What that button is called.",
		},
		dismissed: {
			description: "The alert has been taken off the page and draws nothing.",
		},
	},
	presets: {
		ownColor: "A color of its own",
		buttonsOfYourOwn: "Buttons of your own",
		default: "Default",
		positive: "It went well",
		negative: "It went wrong",
		notice: "Worth knowing",
		dismissible: "Can be dismissed",
	},
	demo: {
		later: "Not now",
		plans: "See the plans",
	},
	slots: {
		default: "What it has to say, when it is not given as `content`.",
		header: "The line at the top, when it is not given as `header`.",
		footer: "Buttons of your own under the words, in place of the dismiss button.",
	},
	events: {
		dismiss: "The alert was taken off the page by its button.",
	},
};
