// The words the docs site shows for <menu>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Menu",
	description:
		"The list of rows that opens out of a button, a picker or a field — things to do, or things to choose between. The list itself: opening and placing it belong to whatever holds it.",
	props: {
		label: {
			description: "What the menu as a whole is called, for a screen reader.",
		},
		size: {
			description: "Size of the rows and their words.",
		},
		role: {
			description:
				"What the menu is for: things to do, things to choose between, or a run of rows inside something that is already one of those.",
		},
		selection: {
			description: "How many rows can be chosen at once. None is a menu of actions, where nothing stays picked.",
		},
		roving: {
			description:
				"The arrow keys move focus from row to row. Off where focus belongs somewhere else, such as a combo box's field.",
		},
	},
	presets: {
		default: "Default",
		settings: "Settings you can tick",
		options: "Options to choose from",
		large: "Large",
	},
	slots: {
		default: "The rows: MenuItem, MenuSection and MenuDivider.",
	},
	events: {
		select: "A row was picked, with its value and its words.",
	},
	demo: {
		rename: "Rename",
		duplicate: "Duplicate",
		export: "Export",
		exportKinds: "PNG, JPG or PDF",
		delete: "Delete",
	},
};
