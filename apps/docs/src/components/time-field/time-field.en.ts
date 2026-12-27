// The words the docs site shows for <time-field>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Time field",
	description:
		"A time of day, typed or picked. It takes a time the ways people write one — 14:30, 2pm, 9h30 — shows it back the reader's own way, and sends HH:MM on a 24-hour clock.",
	props: {
		value: {
			description: "The time a form sends: HH:MM on a 24-hour clock, or empty.",
		},
		text: {
			description: "What is in the field while it is being typed. Written by the component.",
		},
		label: {
			description: "The words above the field.",
		},
		placeholder: {
			description: "Shown while the field is empty.",
		},
		locale: {
			description: "The language the time is written in. Empty is the reader's own.",
		},
		min: {
			description: "The earliest time there is, as HH:MM. The list starts there and an earlier time is invalid.",
		},
		max: {
			description: "The latest time there is, as HH:MM. Before min, the range runs past midnight.",
		},
		step: {
			description: "Minutes between the times in the list, and how far the arrow keys move the time.",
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
		clearable: {
			description: "A cross at the end of the field that empties it.",
		},
		validation: {
			description:
				"Valid, invalid, or neither. Writing that is not a time, or a time outside min and max, is invalid whatever this says.",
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
			description: "The name a form sends the time under, as HH:MM.",
		},
		open: {
			description: "Whether the list is up.",
		},
	},
	presets: {
		default: "Default",
		officeHours: "Office hours, every 15 minutes",
		german: "In German",
		open: "Open",
		sideLabel: "Label beside it",
		invalid: "Invalid",
		disabled: "Disabled",
	},
	events: {
		change: "A time was settled on: picked, stepped to, or typed and left. The detail carries the value and the text.",
		input: "The time is being typed.",
		open: "The list went up or came down.",
	},
};
