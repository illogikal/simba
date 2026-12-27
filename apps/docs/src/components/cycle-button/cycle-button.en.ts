// The words the docs site shows for <cycle-button>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Cycle button",
	description:
		"A button that steps through a short list of states, one press at a time: play then pause, grid then list, on then off.",
	props: {
		states: {
			placeholder: "play,pause",
			description: "The states it steps through, separated by commas.",
		},
		icons: {
			placeholder: "Play,Pause",
			description: "The icon for each state, in the same order.",
		},
		labels: {
			placeholder: "Play,Pause",
			description: "What each state is called. Without them, the states' own names are used.",
		},
		index: {
			description: "Which state it is in now.",
		},
		size: {
			description: "Size of the button.",
		},
		quiet: {
			description: "Drops the background until the button is hovered. On by default.",
		},
		emphasized: {
			description: "Draws it in the accent color rather than in grey.",
		},
		hideLabel: {
			description: "Show the icon alone, with the state's name left for screen readers.",
		},
		disabled: {
			description: "The button cannot be pressed and is skipped by the keyboard.",
		},
		indeterminate: {
			description:
				"Neither state: the dash a button wears when what it switches is half on. The next press settles it.",
		},
		variant: {
			description:
				"Colored reads the states as an opinion: green in the first, red in the last, yellow while half on. A quiet button wears it on the icon and label.",
		},
	},
	presets: {
		default: "Default",
		play: "Play and pause",
		views: "Three views",
		emphasized: "Emphasized",
		colored: "Colored by state",
		coloredQuiet: "Colored, quiet, with labels",
		mixed: "Half on",
	},
	events: {
		change: "The button moved on. The detail carries the new state, its index and its label.",
	},
};
