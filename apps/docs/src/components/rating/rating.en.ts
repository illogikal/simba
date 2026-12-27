// The words the docs site shows for <rating>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Rating",
	description:
		'A row of stars, some of them filled. It is a slider rather than a set of buttons, so a reader hears "3 of 5" and the arrow keys work the way they do elsewhere.',
	props: {
		value: {
			description: "How many stars are filled.",
		},
		max: {
			description: "How many stars there are.",
		},
		label: {
			description: "What is being rated. A rating without one is a row of stars nobody can place.",
		},
		emphasized: {
			description: "The accented star Spectrum uses where the rating carries weight.",
		},
		readOnly: {
			description: "Shown, read out, and not to be changed. Unlike disabled it stays in the tab order.",
		},
		disabled: {
			description: "Cannot be rated.",
		},
		name: {
			description: "The name a form would send the value under.",
		},
	},
	presets: {
		default: "Default",
		emphasized: "Emphasized",
		readOnly: "Read-only",
		outOfTen: "Out of ten",
		disabled: "Disabled",
	},
	events: {
		change: "The rating changed, with its new value.",
	},
};
