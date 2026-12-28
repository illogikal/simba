// The words the docs site shows for <date-picker>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Date picker",
	description:
		"A field with a calendar under it, for one day or for a range. Days go in and come out as plain dates, with no time and no zone to lose.",
	props: {
		withTime: {
			description:
				"Asks for a time of day as well as the day, in a time field under the calendar. The field then shows both.",
		},
		time: {
			description: "The time of day, as HH:MM on a 24-hour clock. Shown the reader's own way.",
		},
		endTime: {
			description: "The time at the far end of a range, as HH:MM.",
		},
		required: {
			description: "A day has to be picked. The label gets Spectrum's asterisk, and the field is read out as required.",
		},
		value: {
			placeholder: "2027-03-10",
			description: "The day that has been picked.",
		},
		end: {
			placeholder: "2027-03-17",
			description: "The far end, when a range is being picked.",
		},
		range: {
			description: "Pick two days rather than one.",
		},
		month: {
			description: "Which month the calendar is showing.",
		},
		cursor: {
			description: "The day the arrow keys are on.",
		},
		today: {
			description: "Which day is today. The tag sets it when it is mounted.",
		},
		min: {
			placeholder: "2027-01-01",
			description: "The earliest day that can be picked.",
		},
		max: {
			placeholder: "2027-12-31",
			description: "The latest day that can be picked.",
		},
		locale: {
			placeholder: "de-AT",
			description: "The language the month, the weekdays and the field are written in. Empty is the reader's own.",
		},
		label: {
			placeholder: "Starts",
			description: "What the field is for.",
		},
		placeholder: {
			placeholder: "Pick a day",
			description: "What the empty field says.",
		},
		size: {
			description: "Size of the field.",
		},
		quiet: {
			description: "Drops the field's box down to one line under it.",
		},
		disabled: {
			description: "The field cannot be used and is skipped by the keyboard.",
		},
		readOnly: {
			description: "The day can be read, but not changed.",
		},
		open: {
			description: "The calendar is open.",
		},
		validation: {
			description: "Whether what the field holds has been checked, and how it came out.",
		},
		fullWidth: {
			description: "Fill the column the field is in, rather than its own width.",
		},
		pickingEnd: {
			description: "Whether the next day picked is the far end of the range rather than its start.",
		},
		hovered: {
			description:
				"The day the reader is over while a range waits for its far end, which previews the stretch a press would take.",
		},
		disabledDays: {
			description: "Days inside the bounds that still cannot be picked — the ones already booked.",
		},
		multiple: {
			description: "Not for a field: picking multiple separate days is what the Calendar is for.",
		},
		values: {
			description: "Every day picked, which only a calendar picking multiple uses.",
		},
		helpText: {
			description: "The words underneath, for what the label cannot say on its own.",
		},
		errorText: {
			description: "What to say there instead while it is invalid.",
		},
	},
	presets: {
		dateTime: "Days and times",
		required: "Required",
		default: "Default",
		range: "A range",
		bounded: "Inside one month",
		german: "In German",
		quiet: "Quiet",
		invalid: "Invalid",
	},
	events: {
		change:
			"A day was picked. The detail carries the day and, on a range, its far end. With a time, the detail carries the times too, and the time fields send it as well.",
		open: "The calendar opened or shut.",
	},
	slots: {
		contextualHelp:
			"A ContextualHelp (the ⓘ) shown after the label, outside it, so its button isn't read as part of the field's name.",
	},
};
