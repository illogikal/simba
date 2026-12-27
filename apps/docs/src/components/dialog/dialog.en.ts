// The words the docs site shows for <dialog>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Dialog",
	description:
		"A window over the page that waits for an answer: a confirmation, a form, a warning the reader has to see before anything else.",
	props: {
		open: {
			description: "The dialog is showing.",
		},
		size: {
			description: "How wide the dialog is, up to filling the window.",
		},
		heading: {
			description: "The line at the top, which names what is being asked.",
		},
		header: {
			description: "A second line beside the heading, for a step count or a date.",
		},
		content: {
			description: "What the dialog says.",
		},
		footer: {
			description: "The line at the bottom, beside the buttons.",
		},
		dismissable: {
			description:
				"Adds the close cross, and lets a press outside the dialog shut it. Buttons in the buttons slot stay as well.",
		},
		divider: {
			description: "Draws the rule under the heading.",
		},
		modal: {
			description: "Dims the page and holds the keyboard inside the dialog until it is answered.",
		},
		dismissOnEscape: {
			description: "Escape shuts the dialog.",
		},
		label: {
			description: "What the dialog is for, for a reader who cannot see the heading.",
		},
		closeLabel: {
			description: "What the close cross is called.",
		},
	},
	presets: {
		default: "Default",
		dismissable: "With a close cross",
		small: "Small",
		takeover: "Filling the window",
	},
	slots: {
		default: "What the dialog says.",
		hero: "A picture across the top, above the heading.",
		buttons: "The buttons at the bottom right.",
	},
	events: {
		close: "The dialog shut. The detail says what shut it.",
	},
	demo: {
		open: "Show the dialog",
		cancel: "Cancel",
		confirm: "Confirm",
	},
};
