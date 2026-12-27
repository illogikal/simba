// The words the docs site shows for <side-nav>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	demo: {
		overview: "Overview",
		reports: "Reports",
		settings: "Settings",
		recent: "Recent",
		all: "Everything",
		daily: "Daily",
		weekly: "Weekly",
	},
	name: "Side navigation",
	description:
		"The list of pages down the side of an app. The rows are written as children, each a link to a page or a heading over a group of them.",
	props: {
		multiLevel: {
			description: "Rows can hold rows of their own, drawn indented under them.",
		},
		hasIcon: {
			description: "Every row keeps room for an icon, so their words line up whether or not each has one.",
		},
		label: {
			description: "What the whole list is for, read out as its name.",
		},
		value: {
			description: "Which row is the page the reader is on, matched against each row's value or link.",
		},
		disabled: {
			description: "No row can be pressed.",
		},
	},
	presets: {
		default: "Default",
		icons: "With icons",
		multiLevel: "Groups and headings",
		disabled: "Disabled",
	},
	slots: {
		default: "The rows: a SideNavItem each, with a label and a link or a value, or a heading with rows inside it.",
	},
	events: {
		select: "A row was pressed, with its value, its words and its link.",
	},
};
