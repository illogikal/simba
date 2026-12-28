// The words the docs site shows for <picker>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Picker",
	description:
		"A button that says what is picked and opens a list of what else there is — a select, with Spectrum's rows and marks instead of the browser's. Drawn as a field or as a picker button, with one answer or multiple.",
	props: {
		options: {
			description:
				"The rows to choose between: one per line or separated by commas, `value=Label` where the value differs from the words, ending in `!` for a row that cannot be picked.",
		},
		value: {
			description: "The value of the row that is picked, in the single form.",
		},
		values: {
			description:
				"The values of the rows that are picked, comma separated, in the multiple form. `value` is left alone, so a page can move between the two forms without losing either.",
		},
		multiple: {
			description: "Multiple rows can be picked at once. The list stays open as they are.",
		},
		selectedWord: {
			description:
				'The word after the count once more than one row is picked: "3 selected", "3 foods". One row shows its own words instead.',
		},
		allSelector: {
			description:
				'A row above the rest that means all of them — a filter\'s "no filter". Picking it clears the others.',
		},
		allSelectorText: {
			description: "What that row says, and what the button says while nothing else is picked.",
		},
		label: {
			description: "What the picker is called, above the button or beside it.",
		},
		placeholder: {
			description: "What the button says with nothing picked and no all-row.",
		},
		size: {
			description: "Size of the button and its rows.",
		},
		asButton: {
			description:
				"Drawn as Spectrum's picker button with this list under it, rather than as a field of its own — the shape for a toolbar or the end of somebody else's field.",
		},
		buttonRounded: {
			description: "The button form with corners all the way round, joined to nothing.",
		},
		direction: {
			description: "Which end of a field the button form is joined to.",
		},
		iconOnly: {
			description: "The button form with no words at all, just the mark.",
		},
		icon: {
			description:
				"The mark in the button. Empty is the chevron every picker wears; any other value is a workflow icon's name.",
		},
		fullWidth: {
			description: "As wide as whatever holds it.",
		},
		sideLabel: {
			description: "The label beside the button rather than above it.",
		},
		quiet: {
			description: "No border or background until it is hovered.",
		},
		loading: {
			description:
				"The rows are on their way: a spinner in place of the chevron, and the list will not open until they are here.",
		},
		open: {
			description: "Whether the list is up.",
		},
		disabled: {
			description: "Cannot be opened or picked from.",
		},
		readOnly: {
			description: "Shows what is picked and will not open.",
		},
		validation: {
			description: "Whether a page says the answer is good or bad. Draws Spectrum's mark and tells a screen reader.",
		},
		helpText: {
			description: "The words under the field: what is expected.",
		},
		errorText: {
			description: "The words under the field while it is invalid, in place of the help text.",
		},
	},
	presets: {
		default: "Default",
		picked: "Something picked",
		multiple: "Multiple",
		allSelector: "With an all-row",
		asButton: "As a picker button",
		iconOnly: "Just the mark",
		loading: "Rows on their way",
		quiet: "Quiet",
		invalid: "Invalid",
	},
	events: {
		change: "A row was picked, with the value, every picked value, and the words the button now shows.",
		open: "The list opened or shut.",
	},
	slots: {
		contextualHelp:
			"A ContextualHelp (the ⓘ) shown after the label, outside it, so its button isn't read as part of the field's name.",
	},
};
