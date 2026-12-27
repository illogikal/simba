// The words the docs site shows for <picker-button>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Picker button",
	description:
		"The little button on the end of a field that opens what the field chooses from — a combo box's list, a date picker's calendar, a picker's menu.",
	props: {
		size: {
			description: "Size of the button, matching the field it is joined to.",
		},
		position: {
			description:
				"Which edge of a field it is joined to. Standalone is the button on its own, with corners all the way round.",
		},
		icon: {
			description:
				"The mark in it: chevron or calendar, both drawn by the component, or the name of a workflow icon to load.",
		},
		label: {
			description:
				"Words beside the mark, for a button that is a picker in its own right rather than the end of a field.",
		},
		quiet: {
			description: "No border or background until it is hovered.",
		},
		rounded: {
			description: "Corners all the way round, for a button joined to nothing.",
		},
		open: {
			description: "Whether what it opens is up. Draws the pressed state.",
		},
		invalid: {
			description: "The field it belongs to has something wrong with it.",
		},
		disabled: {
			description: "Cannot be pressed.",
		},
		focusable: {
			description:
				"The button takes the keyboard. Off inside a field, where the field takes it and the arrow keys open the list.",
		},
	},
	presets: {
		default: "Default",
		calendar: "Calendar mark",
		withLabel: "With words",
		quietOpen: "Quiet, open",
	},
	events: {
		click: "The button was pressed.",
	},
};
