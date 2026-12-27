// The words the docs site shows for <action-menu>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Action menu",
	description:
		"A button that opens a short menu of things to do. The rows are its children; picking one says which was picked and shuts the menu.",
	props: {
		placement: {
			description: "Which side of the button the menu opens on. It moves to the other side when there is no room.",
		},
		tip: {
			description: "Gives the menu a small triangle pointing back at the button.",
		},
		size: {
			description: "Size of the button and the rows.",
		},
		label: {
			description: "What the button does. It wears an icon and no words, so it says nothing without one.",
		},
		icon: {
			description: "The icon on the button. The three dots are what an action menu wears nearly everywhere.",
		},
		alignment: {
			description: "Which edge of the button the menu lines up with.",
		},
		quiet: {
			description: "Drops the button's background until it is hovered.",
		},
		disabled: {
			description: "The button cannot be pressed and the menu cannot be opened.",
		},
		open: {
			description: "Whether the menu is showing. Closing it any other way comes back here.",
		},
	},
	presets: {
		default: "Default",
		open: "Open",
		quiet: "Quiet",
		disabled: "Disabled",
		tip: "With tip",
	},
	demo: {
		rename: "Rename",
		duplicate: "Duplicate",
		sortName: "Sort by name",
		sortDate: "Sort by date",
		rulers: "Show rulers",
		delete: "Delete",
	},
	slots: {
		default: "The rows, as `<ActionMenuItem>` children.",
	},
};
