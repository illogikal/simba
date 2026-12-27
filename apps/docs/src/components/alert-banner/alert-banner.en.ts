// The words the docs site shows for <alert-banner>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Alert banner",
	description:
		"A bar across the top of a page or a panel with something about the whole app, such as a lost connection or an ending session, and perhaps one thing to do about it. A message about one part of a page is an In-line alert, and one that comes and goes a Toast.",
	props: {
		variant: {
			description:
				"Neutral, info, positive, warning or negative. Positive and warning are simba's, on Spectrum's own positive and notice colors; warning is dark text on orange.",
		},
		text: {
			description: "The message. Children replace it.",
		},
		actionLabel: {
			description: "The one thing to do about it, as an outline button at the end. Empty is none.",
		},
		dismissable: {
			description: "A close button after a divider. Off for a banner that must stay until its cause is gone.",
		},
		closeLabel: {
			description: "What the close button is called for screen readers.",
		},
		open: {
			description: "Whether it is showing. The close button shuts it.",
		},
	},
	presets: {
		default: "Default",
		info: "Info",
		positive: "Positive",
		warning: "Warning",
		negative: "Negative",
		fixed: "Not dismissable",
	},
	events: {
		action: "Its button was pressed.",
		close: "Its close button was pressed, and it shut.",
	},
	slots: {
		default: "The message, in place of text.",
	},
};
