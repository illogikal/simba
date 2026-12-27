// The words the docs site shows for <steplist>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Steplist",
	description:
		"How far through something the reader is — a checkout, a wizard, a form in parts. Everything before the current step is drawn as done, everything after it as still to come.",
	props: {
		steps: {
			description: "The steps: one per line or separated by commas, ending in `!` for a step that cannot be jumped to.",
		},
		at: {
			description: "Which step the reader is on, counting from zero.",
		},
		showLabels: {
			description: "The words under each marker. Off, they are still there for a screen reader and for the tooltip.",
		},
		interactive: {
			description: "The steps can be jumped to, which makes every marker a button.",
		},
		small: {
			description: "Smaller markers and tighter spacing, for a list that is part of something else.",
		},
		tooltip: {
			description: "The step's words on hover, for a list drawn without labels.",
		},
		label: {
			description: "What the whole list is for, read out as its name.",
		},
	},
	presets: {
		default: "Default",
		interactive: "Steps you can jump to",
		markersOnly: "Markers only",
		small: "Small",
	},
	events: {
		change: "The reader moved to another step, with its number and its words.",
	},
};
