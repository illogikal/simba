// The words the docs site shows for <help-text>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Help text",
	description: "The words under a field: what is expected of the person, or what went wrong with what they gave.",
	props: {
		label: {
			description: "What it says.",
		},
		variant: {
			description: "Grey for a hint, red for what went wrong.",
		},
		size: {
			description: "Size of the words, to match the field above them.",
		},
		icon: {
			description: "Draw the alert mark in front of the words. Only on the red one.",
		},
		disabled: {
			description: "Greyed out, for a field that is switched off.",
		},
	},
	presets: {
		default: "Default",
		error: "What went wrong",
		large: "Large",
		disabled: "Disabled",
	},
	slots: {
		default: "The words, when they are not given as `label`.",
	},
};
