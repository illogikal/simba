// The words the docs site shows for <combo-box>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Combo box",
	description:
		"A text field with a list under it, for picking one of many when typing the first letters is quicker than scrolling.",
	props: {
		name: {
			description: "The form field name, so a plain form submit carries the value.",
		},
		autoComplete: {
			description: "The autofill token, so the browser can fill a saved value in.",
		},
		sideLabel: {
			description: "The label beside the field rather than above it.",
		},
		options: {
			placeholder: "gb=United Kingdom, fr=France, de=Germany!",
			description:
				"The rows, separated by commas or one to a line. A row can carry a value of its own, and ends in ! when it cannot be picked.",
		},
		value: {
			description: "The value that has been picked.",
		},
		text: {
			description: "What is in the field, which is not what has been picked until it is.",
		},
		label: {
			placeholder: "Country",
			description: "What the field is for.",
		},
		placeholder: {
			placeholder: "Type to search",
			description: "What the empty field says.",
		},
		filter: {
			description: "How the list narrows as the field is typed in.",
		},
		size: {
			description: "Size of the field.",
		},
		quiet: {
			description: "Drops the field's box down to one line under it.",
		},
		loading: {
			description: "Shows that the rows are on their way.",
		},
		disabled: {
			description: "The field cannot be used and is skipped by the keyboard.",
		},
		readOnly: {
			description: "The field can be read and copied, but not changed.",
		},
		open: {
			description: "The list is open.",
		},
		active: {
			description: "Which row the arrow keys are on.",
		},
		validation: {
			description: "Whether what the field holds has been checked, and how it came out.",
		},
		fullWidth: {
			description: "Fill the column the field is in, rather than its own width.",
		},
		multiple: {
			description:
				"Pick more than one. The list stays open as rows are ticked, and the field says how many are picked.",
		},
		values: {
			placeholder: "fr,jp",
			description: "Everything picked, as a comma-separated list of values.",
		},
		selectedWord: {
			description: 'The word after the count once multiple rows are picked ("3 selected").',
		},
		helpText: {
			description: "The words underneath, for what the label cannot say on its own.",
		},
		errorText: {
			description: "What to say there instead while it is invalid.",
		},
		optionIcon: {
			description:
				"An icon for each row, drawn before its label: the icon's name, with {value} standing for the row's value. {value} alone when the values are icon names; flags:{value} for countries by code. The field then draws the chosen row's icon inside it too.",
		},
		icon: {
			description:
				"An icon's name, drawn inside the field before the text, as a search field draws its magnifier: what the field holds, at a glance. It isn't announced.",
		},
	},
	presets: {
		sideLabel: "Label beside it",
		default: "Default",
		starts: "Matching the start",
		quiet: "Quiet",
		loading: "Loading",
		invalid: "Wrong",
		valid: "Valid",
		multiple: "Multiple",
		withIcon: "With an icon inside",
		rowIcons: "A flag on every row",
	},
	events: {
		input: "The field was typed in. The detail carries the text.",
		change: "A row was picked. The detail carries the value, its label and the text.",
		open: "The list opened or shut.",
	},
	slots: {
		contextualHelp:
			"A ContextualHelp (the ⓘ) shown after the label, outside it, so its button isn't read as part of the field's name.",
	},
};
