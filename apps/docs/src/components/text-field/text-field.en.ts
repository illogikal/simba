// The words the docs site shows for <text-field>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Text field",
	description:
		"One line of writing, with its name above or beside it and its help underneath. It says what kind of writing it takes, which decides the keyboard a phone offers and what a browser will fill in.",
	props: {
		clearable: {
			description: "Draws a cross at the end of the field that empties it.",
		},
		clearLabel: {
			description:
				'What that cross is called, for a reader who cannot see it. Empty, it is called "Clear the writing".',
		},
		label: {
			description: "The name of the field, read out with it.",
		},
		ariaLabel: {
			description:
				'What the field is called where it shows no label: read out instead, never drawn. Without it a screen reader hears "Text field".',
		},
		placeholder: {
			description:
				"Grey words in the empty field. They go when writing starts, so anything still needed belongs in the label or the help text.",
		},
		value: {
			description: "What the field holds.",
		},
		type: {
			description: "What kind of writing it takes.",
		},
		size: {
			description: "Size of the field.",
		},
		quiet: {
			description: "Draws it as a single underline rather than a box.",
		},
		sideLabel: {
			description: "Puts the name beside the field rather than above it.",
		},
		fullWidth: {
			description: "Takes the whole width it is given.",
		},
		validation: {
			description: "Whether what the field holds has been checked, and how it came out.",
		},
		helpText: {
			description: "Words under the field saying what is expected.",
		},
		errorText: {
			description: "Words under the field while what it holds is wrong, in place of the help text.",
		},
		maxLength: {
			description: "The most characters it takes. 0 is no limit.",
		},
		showCount: {
			description: "Shows how much is left of the limit, at the end of the name's row.",
		},
		required: {
			description: "Marks it as one that must be filled in.",
		},
		readOnly: {
			description: "Shows what it holds but takes no writing.",
		},
		disabled: {
			description: "Greys it out and takes no writing.",
		},
		name: {
			description: "What a form sends it under.",
		},
		autoComplete: {
			description: "What the browser may fill in here.",
		},
		pattern: {
			description: "The pattern a form checks the writing against.",
		},
	},
	presets: {
		default: "Default",
		help: "With a count and help",
		invalid: "Invalid",
		valid: "Valid",
		quiet: "Quiet",
		sideLabel: "Name beside it",
		readOnly: "Read only",
		disabled: "Disabled",
	},
	events: {
		input: "Every keystroke, with what the field now holds.",
		change: "When writing stops, with what the field holds.",
	},
	slots: {
		contextualHelp:
			"A ContextualHelp (the ⓘ) shown after the label, outside it, so its button isn't read as part of the field's name.",
	},
};
