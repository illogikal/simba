// The words the docs site shows for <color-field-group>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Color field group",
	description:
		"A list of colors, one field to a row, that can be added to, taken from and put in another order. The value is the same comma-separated list a swatch group takes.",
	props: {
		colors: {
			description: "The colors, one per line or separated by commas.",
		},
		label: {
			description: "The words above the whole group.",
		},
		addLabel: {
			description: "What the button at the end says.",
		},
		helpText: {
			description: "What the page says underneath.",
		},
		size: {
			description: "How big the rows are.",
		},
		compact: {
			description: "A row with nothing but a swatch and the writing, for a long list.",
		},
		colorSpace: {
			description: "The space the rows work in.",
		},
		format: {
			description: "How each color is written back.",
		},
		alpha: {
			description: "Lets the colors be see-through.",
		},
		spacePicker: {
			description: "Lets the reader change the space from inside each picker.",
		},
		variables: {
			description: "Lets a row hold a CSS variable rather than a color of its own.",
		},
		maxColors: {
			description: "How many rows there may be. Zero is no limit.",
		},
		disabled: {
			description: "Greys the whole group and takes it out of reach.",
		},
		readOnly: {
			description: "Shows the colors without letting anyone change them.",
		},
		dragging: {
			description: "Which row is being dragged. Worked out, not set.",
		},
		dropAt: {
			description: "Where that row would land. Worked out, not set.",
		},
	},
	events: {
		change: "A color changed, a row was added or removed, or the order changed.",
	},
	presets: {
		default: "Default",
		compact: "Compact",
		empty: "Empty",
		max: "Up to a limit",
		variables: "From the theme",
		helpText: "With help text",
		readOnly: "Read only",
		disabled: "Disabled",
	},
};
