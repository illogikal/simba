// The words the docs site shows for <search>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Search",
	description:
		"A field with a magnifier in it and a cross for emptying it. It can offer what can be searched for as you type, and hold what has already been searched for as chips.",
	props: {
		ariaLabel: {
			description: "What the field is called when there is no visible label, read out as its name: in a toolbar, say.",
		},
		clearable: {
			description: "Draws the cross that empties the search.",
		},
		value: {
			description: "What is in the field.",
		},
		placeholder: {
			description: "The grey words in an empty field.",
		},
		defaultValue: {
			description:
				"What a search falls back to with nothing typed, shown where a placeholder would be when there is none.",
		},
		label: {
			description: "What the field is for, written above it.",
		},
		size: {
			description: "Size of the field, its magnifier and its cross.",
		},
		quiet: {
			description: "No border until it is hovered or has the keyboard.",
		},
		disabled: {
			description: "The field cannot be read or typed in.",
		},
		readOnly: {
			description: "The field can be read but not typed in.",
		},
		loading: {
			description: "A search is already running: the cross is a spinner until it comes back.",
		},
		fullWidth: {
			description: "The field takes the whole width it is given.",
		},
		fullHeight: {
			description: "A taller field with a larger magnifier, for a search that is the point of the page.",
		},
		name: {
			description: "What a form would send the text under.",
		},
		inputType: {
			description: "What the field takes: a date field gives a date picker, a number field a number pad.",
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
		tags: {
			description: "What has already been searched for, as chips in the field: one per line or separated by commas.",
		},
		tagsRemovable: {
			description: "Each chip carries a cross that takes it off.",
		},
		tagsReorderable: {
			description: "The chips can be dragged into another order, for a search where the order is the query.",
		},
		collects: {
			description: "A row picked from the list becomes a chip rather than filling the field.",
		},
		suggestions: {
			description:
				"What can be searched for: one per line or separated by commas. Typing narrows it, matched anywhere in a word rather than only at its start.",
		},
		external: {
			description:
				"The page narrows the suggestions itself — they arrive already filtered, so the list is shown as it came.",
		},
		suggestionsLoading: {
			description: "The suggestions are on their way: the list says it is waiting rather than that there is nothing.",
		},
		open: {
			description: "The list under the field is up.",
		},
		highlighted: {
			description: "Which row of the list the keyboard is on.",
		},
		limit: {
			description: "The most rows to offer at once.",
		},
	},
	presets: {
		default: "Default",
		suggestions: "With suggestions",
		collecting: "Collecting chips",
		loading: "Searching",
		waiting: "Waiting for suggestions",
		quiet: "Quiet",
		fullHeight: "Full height",
		invalid: "Invalid",
		disabled: "Disabled",
	},
	events: {
		input: "The field was typed in, with what is in it now.",
		search: "Enter was pressed with no row to take, so the text is the search.",
		select: "A row was taken from the list.",
		clear: "The cross emptied the field.",
		tags: "A chip was added, taken off or moved, with the whole row as it now stands.",
		open: "The list opened or shut.",
	},
	slots: {
		contextualHelp:
			"A ContextualHelp (the ⓘ) shown after the label, outside it, so its button isn't read as part of the field's name.",
	},
};
