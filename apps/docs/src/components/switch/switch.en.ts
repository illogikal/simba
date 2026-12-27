// The words the docs site shows for <switch>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Switch",
	description:
		"A setting that takes effect the moment it is flicked. Use it where there is nothing to confirm; a checkbox is for a choice a form will send later.",
	props: {
		label: {
			description: "The words beside the switch, saying what it turns on.",
		},
		size: {
			description: "Size of the switch and its words.",
		},
		checked: {
			description: "Whether it is on.",
		},
		emphasized: {
			description: "The accented switch, for a setting that carries weight.",
		},
		readOnly: {
			description: "It can be read and reached but not flicked; the pointer says so, and a screen reader is told.",
		},
		disabled: {
			description: "It cannot be read or flicked.",
		},
		labelFirst: {
			description: "The words come first and the switch sits at the end, for a column of settings.",
		},
		name: {
			description: "What a form would send it under.",
		},
		value: {
			description: "What a form would send when it is on.",
		},
		fullWidth: {
			description: "It fills the column it is in rather than the width of its own words.",
		},
		helpText: {
			description: "The words underneath, for what the label cannot say on its own.",
		},
	},
	presets: {
		default: "Default",
		on: "On",
		settingsRow: "A row of settings",
		readOnly: "Read-only",
		disabled: "Disabled",
	},
	events: {
		change: "It was flicked, with whether it is now on and the value it carries.",
	},
};
