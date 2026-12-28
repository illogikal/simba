// The words the docs site shows for <dial>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Dial",
	description:
		"A knob that turns through three quarters of a circle, for a value a page wants in little room: a volume, a mix, a speed.",
	props: {
		value: {
			description: "Where the dial is turned to.",
		},
		min: {
			description: "The value at the dial's low end.",
		},
		max: {
			description: "The value at its high end.",
		},
		step: {
			description: "How far one step moves it. Zero lets it turn smoothly.",
		},
		label: {
			placeholder: "Volume",
			description: "What the dial is for.",
		},
		showValue: {
			description: "Show the number beside the label.",
		},
		size: {
			description: "Size of the dial.",
		},
		disabled: {
			description: "The dial cannot be turned and is skipped by the keyboard.",
		},
		validation: {
			description: "Whether what the field holds has been checked, and how it came out.",
		},
		helpText: {
			description: "The words underneath, for what the label cannot say on its own.",
		},
		errorText: {
			description: "What to say there instead while it is invalid.",
		},
		hideLabel: {
			description: "The label names the dial for a screen reader but isn't drawn, as on a player's volume.",
		},
		unit: {
			description: "Written after the number, shown and read out: % makes a volume say 80%, not 80.",
		},
	},
	presets: {
		default: "Default",
		withValue: "With its value",
		steps: "In steps of five",
		small: "Small",
		disabled: "Disabled",
		invalid: "Invalid",
	},
	events: {
		input: "The dial is being turned. The detail carries the value, its fraction and the two ends.",
		change: "The dial was let go. The detail is the same as the input's.",
	},
};
