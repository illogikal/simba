// The words the docs site shows for <progress-bar>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Progress bar",
	description:
		"How far through a job something is. With no value it is the sliding bar, for a job whose length is not known yet.",
	props: {
		ownColor: {
			description: "A color of the page's own for the fill, in place of the default blue.",
		},
		value: {
			description: "How far along the job is, between min and max. Left out, the bar slides instead of filling.",
		},
		min: {
			description: "The number the track starts at.",
		},
		max: {
			description: "The number the track ends at.",
		},
		label: {
			description: "What the job is. A bar without one is a bar nobody can read.",
		},
		size: {
			description: "Height of the track and size of the words.",
		},
		indeterminate: {
			description: "The sliding bar, even though a value was given.",
		},
		showValue: {
			description: "Draws how far along it is at the end of the label line.",
		},
		valueLabel: {
			description: "The words for the value, when a percentage is not what the number means.",
		},
		sideLabel: {
			description: "The label beside the bar rather than above it.",
		},
		staticWhite: {
			description: "White whatever the theme says, for a bar on a picture or a colored panel.",
		},
	},
	presets: {
		ownColor: "A color of its own",
		default: "Default",
		indeterminate: "No value yet",
		sideLabel: "Label beside it",
		ownWords: "Words of its own",
		large: "Large",
	},
	slots: {
		default: "Words for the label, in place of the `label` prop.",
	},
};
