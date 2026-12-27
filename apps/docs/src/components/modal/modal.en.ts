// The words the docs site shows for <modal>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Modal",
	description:
		"The box that comes up over a dimmed page, holding whatever you put in it. A Dialog is the box with a heading and buttons; this is the container around content of your own.",
	props: {
		open: {
			description: "Whether the box is up.",
		},
		size: {
			description: "How much of the window it takes. The last two fill it.",
		},
		label: {
			description: "What the box is called, for a screen reader.",
		},
		dismissable: {
			description: "A press on the dimmed page behind closes it.",
		},
		dismissOnEscape: {
			description: "Escape closes it. Off for something that has to be answered.",
		},
		responsive: {
			description: "On a phone-sized window, fill the screen rather than floating in the middle of it.",
		},
	},
	presets: {
		cannotEscape: "Escape will not close it",
		default: "Default",
		large: "Large, dismissable",
		fullscreen: "Filling the window",
	},
	slots: {
		default: "Whatever goes in the box.",
	},
	events: {
		close: "The box has gone — by Escape, by a press on the dimmed page, or by being told to.",
	},
	demo: {
		open: "Open it",
		close: "Close",
		heading: "Pick a plan",
		text: "Everything in Standard, plus the things you asked for.",
	},
};
