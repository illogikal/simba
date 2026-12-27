// The words the docs site shows for <radio>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Radio group",
	description:
		"A set of radio buttons: one question, one answer. The group holds the value and hands every button the same size and treatment.",
	props: {
		label: {
			description: "What the set as a whole is asking. Read out as the group's name.",
		},
		value: {
			description: "The value of the button that is picked.",
		},
		horizontal: {
			description: "The buttons in a row rather than down the page.",
		},
		size: {
			description: "Size of the buttons and their words.",
		},
		emphasized: {
			description: "The accented dot Spectrum uses where the choice carries weight.",
		},
		validation: {
			description: "Whether a page says the answer is good or bad. Draws the ring and tells a screen reader.",
		},
		readOnly: {
			description: "Shown, read out, and not to be changed. Unlike disabled it stays in the tab order.",
		},
		disabled: {
			description: "Cannot be answered.",
		},
		required: {
			description: "Marks the question as one that has to be answered.",
		},
		name: {
			description: "The name every button is sent under in a form. Left empty, the group makes one up.",
		},
		sideLabel: {
			description: "The label beside the buttons rather than above them.",
		},
		helpText: {
			description: "The words under the set: what is expected.",
		},
		errorText: {
			description: "The words under the set while it is invalid, in place of the help text.",
		},
	},
	presets: {
		default: "Default",
		horizontal: "In a row",
		emphasized: "Emphasized",
		invalid: "Invalid",
		readOnly: "Read-only",
	},
	slots: {
		default: "The buttons: Radio, each with its own label and value.",
	},
	events: {
		change: "A button was picked, with its value.",
	},
	demo: {
		email: "By email",
		text: "By text",
		none: "Not at all",
	},
};
