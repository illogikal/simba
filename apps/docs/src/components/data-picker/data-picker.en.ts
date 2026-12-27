// The words the docs site shows for <data-picker>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Data select",
	description:
		"A combo box with a list already in it — countries, US states, time zones — narrowed and ordered by its own props rather than by writing the options out.",
	props: {
		kind: {
			description: "Which list the rows come from.",
		},
		only: {
			description: 'Keep only these, by value: "US,CA,MX". Empty means all of them.',
		},
		except: {
			description: "Drop these, by value. Applied after `only`, so it always wins.",
		},
		first: {
			description: "Pin these to the top, in the order given, above any heading.",
		},
		sections: {
			description: "Draw the list's own headings, where it has them.",
		},
		locale: {
			description: "What language to name things in. Empty means the page's own.",
		},
	},
	presets: {
		default: "Every country",
		pinned: "With the usual ones first",
		narrowed: "A few countries only",
		states: "States, grouped",
		zones: "Time zones, grouped",
		multiple: "More than one country",
	},
	events: {
		input: "While the field is being typed in.",
		change: "Once a row has been picked.",
	},
};
