// The words the docs site shows for <checkbox>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Checkbox",
	description:
		"A box that is on, off, or neither. The words beside it are part of the control: clicking them ticks the box.",
	props: {
		label: {
			description: "The words beside the box.",
		},
		hideLabel: {
			description:
				"The label is read out but not drawn, for a box whose meaning is plain from where it sits — the one at the head of a table's column, say.",
		},
		size: {
			description: "Size of the box and its words.",
		},
		checked: {
			description: "The box is ticked.",
		},
		indeterminate: {
			description: "Neither on nor off: the dash a parent box wears when some of its children are ticked.",
		},
		emphasized: {
			description: "The accented tick, where the choice carries weight.",
		},
		readOnly: {
			description: "Shown and read out, but not to be changed. Unlike disabled it stays in the tab order.",
		},
		disabled: {
			description: "The box cannot be ticked and is skipped by the keyboard.",
		},
		name: {
			description: "The name a form would send it under.",
		},
		value: {
			description: "The value a form would send when it is ticked.",
		},
		validation: {
			description: "Whether what the field holds has been checked, and how it came out.",
		},
		fullWidth: {
			description: "Fill the column the field is in, rather than its own width.",
		},
		helpText: {
			description: "The words underneath, for what the label cannot say on its own.",
		},
		errorText: {
			description: "What to say there instead while it is invalid.",
		},
	},
	presets: {
		default: "Default",
		checked: "Ticked",
		indeterminate: "Half-ticked",
		disabled: "Disabled",
		valid: "Valid",
		invalid: "Invalid",
	},
};
