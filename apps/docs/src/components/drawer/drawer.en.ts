// The words the docs site shows for <drawer>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Drawer",
	description:
		"A panel that slides in from an edge of the window, for the settings or the details that belong beside the page rather than over it.",
	props: {
		open: {
			description: "The drawer is showing.",
		},
		side: {
			description: "Which edge it slides in from. Start and end follow the reading direction.",
		},
		size: {
			description: "How far it reaches in from its edge.",
		},
		heading: {
			description: "The line at the top, which names what is in it.",
		},
		content: {
			description: "What the drawer says.",
		},
		dismissable: {
			description: "Adds the close cross, and lets a press outside the drawer shut it.",
		},
		modal: {
			description: "Dims the page and holds the keyboard inside the drawer until it is shut.",
		},
		dismissOnEscape: {
			description: "Escape shuts the drawer.",
		},
		label: {
			description: "What the drawer is for, for a reader who cannot see the heading.",
		},
		closeLabel: {
			description: "What the close cross is called.",
		},
	},
	presets: {
		default: "Default",
		start: "From the start edge",
		bottom: "From the bottom",
		large: "Large",
	},
	slots: {
		default: "What the drawer holds.",
		footer: "The line at the bottom, for the buttons.",
	},
	events: {
		close: "The drawer shut. The detail says what shut it.",
	},
	demo: {
		open: "Show the drawer",
		done: "Done",
	},
};
