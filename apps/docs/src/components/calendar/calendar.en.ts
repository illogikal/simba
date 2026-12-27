// The words the docs site shows for <calendar>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Calendar",
	description: "A month of days to pick from: one day, a stretch of them, or multiple separate ones.",
	props: {
		value: {
			description: "The day picked, or the near end of a range, as YYYY-MM-DD.",
		},
		end: {
			description: "The far end of a range.",
		},
		range: {
			description: "Pick a stretch of days: the first press starts it, the second closes it.",
		},
		multiple: {
			description: "Pick multiple separate days; pressing one that is picked takes it back out.",
		},
		month: {
			description: "Which month is on show. Empty follows the day picked, or today.",
		},
		values: {
			description: "Every day picked, when multiple can be.",
		},
		disabledDays: {
			description:
				"Days inside the bounds that still cannot be picked — the ones already booked, the days a shop is shut.",
		},
		cursor: {
			description: "The day the keyboard is on inside the grid.",
		},
		hovered: {
			description: "The day the pointer is over, while a range is waiting for its far end.",
		},
		pickingEnd: {
			description: "Whether the next press sets the far end of the range rather than starting a new one.",
		},
		today: {
			description: "Which day is drawn as today. Empty reads the clock.",
		},
		min: {
			description: "The earliest day that can be picked.",
		},
		max: {
			description: "The latest day that can be picked.",
		},
		locale: {
			description:
				"The language the month and the weekdays are written in, and which day the week starts on. Empty is the reader's own.",
		},
		size: {
			description: "Size of the grid and its text.",
		},
		label: {
			description: "What the calendar is for, for a reader meeting the grid on its own.",
		},
		years: {
			description: "A second pair of chevrons that steps a year at a time.",
		},
		buttons: {
			description: "The row of buttons under the grid.",
		},
		todayLabel: {
			description: "What the button that goes back to today is called.",
		},
		clearLabel: {
			description: "What the button that takes the selection back out is called.",
		},
		selectionLabel: {
			description: "What the button that goes back to the picked day is called.",
		},
		disabled: {
			description: "The calendar is read, not answered.",
		},
		readOnly: {
			description: "The days shown cannot be changed, but the calendar is not dimmed.",
		},
	},
	presets: {
		default: "Default",
		range: "A stretch of days",
		multiple: "Multiple days",
		bounded: "Bounded",
		withButtons: "With the buttons",
		disabled: "Disabled",
	},
	events: {
		change:
			"A day was picked, or the selection was taken back out. The detail carries the day, the far end, and every day picked.",
		month: "A different month was put on show.",
	},
};
