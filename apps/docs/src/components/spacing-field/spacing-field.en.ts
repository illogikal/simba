// The words the docs site shows for <spacing-field>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Spacing field",
	description:
		"A length that can hold a variable. A stepper can only hold a number, and most of the lengths in a themed page are not numbers but names — so this is a text field with the spacing scale behind it, and what is typed is what is kept.",
	props: {
		clearable: {
			description: "Draws the cross that empties the field.",
		},
		value: {
			description:
				"The length, exactly as typed or picked: `12px`, `0`, `auto`, `var(--spectrum-spacing-200)`. Never rewritten into what it comes out as.",
		},
		label: {
			description: "The words above the field.",
		},
		placeholder: {
			description: "Shown while the field is empty.",
		},
		scale: {
			description:
				"The tokens the list offers, one per line or separated by commas. Empty means Spectrum's own spacing scale.",
		},
		variables: {
			description: "Also offer the variables the page itself declares, narrowed to the ones that come out as a length.",
		},
		size: {
			description: "Size of the field and its controls.",
		},
		quiet: {
			description: "Drops the field's border until it is used.",
		},
		sideLabel: {
			description: "The label beside the field rather than above it.",
		},
		fullWidth: {
			description: "The field fills what contains it.",
		},
		validation: {
			description: "Valid, invalid, or neither.",
		},
		helpText: {
			description: "A line under the field.",
		},
		errorText: {
			description: "Replaces the help text while the field is invalid.",
		},
		required: {
			description: "The form will not send without it.",
		},
		readOnly: {
			description: "Shown and read out, but not to be changed.",
		},
		disabled: {
			description: "The field cannot be used.",
		},
		name: {
			description: "The name a form would send the value under.",
		},
		resolved: {
			description: "What the variable in the field comes out as here. Written by the component.",
		},
		chain: {
			description: "The names a variable passes through to get to its value. Written by the component.",
		},
		open: {
			description: "Whether the list is up.",
		},
	},
	presets: {
		default: "Default",
		aPlainLength: "A plain length",
		pageVariables: "The page's own variables",
		sideLabel: "Label beside it",
		invalid: "Invalid",
		disabled: "Disabled",
	},
	events: {
		change: "The length changed.",
		input: "The length is being typed.",
		open: "The list went up or came down.",
	},
};
