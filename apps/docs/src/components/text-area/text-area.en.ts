// The words the docs site shows for <text-area>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Text area",
	description:
		"Multiple lines of writing, with its name above or beside it and its help underneath. It can be dragged bigger, or it can grow with the writing, which is the same control measuring itself after every keystroke.",
	props: {
		clearable: {
			description: "Draws a cross in the top corner that empties the area. Off by default.",
		},
		label: {
			description: "The name of the area, read out with it.",
		},
		placeholder: {
			description: "Grey words in the empty area. They go when writing starts.",
		},
		value: {
			description: "What the area holds.",
		},
		size: {
			description: "Size of the area.",
		},
		rows: {
			description: "How many lines it is drawn at before it is written in. 0 leaves it to Spectrum's smallest height.",
		},
		grows: {
			description: "It grows as the writing does, rather than scrolling inside a fixed height.",
		},
		resize: {
			description: "Which way the reader may drag it bigger. An area that grows, and a quiet one, are never dragged.",
		},
		quiet: {
			description: "Draws it as a single underline rather than a box.",
		},
		sideLabel: {
			description: "Puts the name beside the area rather than above it.",
		},
		fullWidth: {
			description: "Takes the whole width it is given.",
		},
		validation: {
			description: "Whether what the area holds has been checked, and how it came out.",
		},
		helpText: {
			description: "Words under the area saying what is expected.",
		},
		errorText: {
			description: "Words under the area while what it holds is wrong, in place of the help text.",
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
	},
	presets: {
		default: "Default",
		counted: "With a count",
		grows: "Grows with the writing",
		invalid: "Invalid",
		quiet: "Quiet",
		fixed: "Fixed height",
		readOnly: "Read only",
		disabled: "Disabled",
	},
	events: {
		input: "Every keystroke, with what the area now holds.",
		change: "When writing stops, with what the area holds.",
	},
	slots: {
		contextualHelp:
			"A ContextualHelp (the ⓘ) shown after the label, outside it, so its button isn't read as part of the field's name.",
	},
};
