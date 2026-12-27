// The words the docs site shows for <countdown>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Countdown",
	description:
		"How long until a moment, counted down a unit at a time: the days to a launch, the minutes to a kick-off, or how long ago something was.",
	props: {
		to: {
			placeholder: "2027-01-01T00:00:00Z",
			description: "The moment it counts to, as a date and time.",
		},
		units: {
			placeholder: "days,hours,minutes,seconds",
			description:
				"Which units are shown, separated by commas. What is left over above the largest one is rolled into it.",
		},
		now: {
			description: "The clock. The tag writes the time here on every tick.",
		},
		interval: {
			description: "How often it ticks, in milliseconds.",
		},
		countUp: {
			description: "Past the moment, carry on counting into how long ago it was.",
		},
		agoWord: {
			description: 'The word drawn after the numbers once the moment has gone ("3 days ago").',
		},
		pad: {
			description: "Pad every number to two digits.",
		},
		labels: {
			description: "Show each number's unit under it.",
		},
		locale: {
			placeholder: "de-AT",
			description: "The language the unit names are written in. Empty is the reader's own.",
		},
		running: {
			description: "The clock is ticking. Turn it off to hold the numbers where they are.",
		},
	},
	presets: {
		default: "Default",
		short: "Hours, minutes, seconds",
		long: "Years and months",
		bare: "Numbers only",
	},
	events: {
		finish: "The moment arrived. The detail carries the moment it was counting to.",
	},
};
