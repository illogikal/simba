// The words the docs site shows for <stepper>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Stepper",
	description:
		"A number with two little buttons that walk it. For a figure a reader nudges — copies, seats, a zoom level — rather than one they type from scratch.",
	props: {
		value: {
			description: "The number itself. Whatever it is set from, it lands on a step and inside its bounds.",
		},
		min: {
			description: "The lowest it goes.",
		},
		max: {
			description: "The highest it goes.",
		},
		step: {
			description: "How far one press, or one arrow key, moves it. Fractions are fine: `0.25` counts in quarters.",
		},
		label: {
			description: "What the number is for, written above the field.",
		},
		size: {
			description: "Size of the field and its buttons.",
		},
		quiet: {
			description: "No border until it is hovered or has the keyboard.",
		},
		autoWidth: {
			description: "The field is only as wide as its number, rather than a fixed width.",
		},
		typable: {
			description: "The number can be typed as well as stepped. Off, the buttons are the only way to move it.",
		},
		disabled: {
			description: "The number cannot be read or changed.",
		},
		readOnly: {
			description: "The number can be read but not changed.",
		},
		validation: {
			description: "Whether what is in the field passed, failed, or has not been judged.",
		},
		helpText: {
			description: "The words under the field: what is expected.",
		},
		errorText: {
			description: "The words under the field while it is invalid, in place of the help text.",
		},
		name: {
			description: "What a form would send the number under.",
		},
	},
	presets: {
		default: "Default",
		quiet: "Quiet",
		fractions: "Counting in quarters",
		buttonsOnly: "Buttons only",
		invalid: "Invalid",
		disabled: "Disabled",
	},
	events: {
		change: "The number moved, by a press, a key, or typing.",
	},
	slots: {
		contextualHelp:
			"A ContextualHelp (the ⓘ) shown after the label, outside it, so its button isn't read as part of the field's name.",
	},
};
