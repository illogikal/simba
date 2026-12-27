// The words the docs site shows for <tray>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Tray",
	description:
		"A panel that slides up from the bottom of the window over a dimmed page, for what a popover or a dialog would hold on a large screen: a menu, a picker, a short form. As wide as the window in portrait, 375px in landscape.",
	props: {
		label: {
			description: "What the tray is called for screen readers. Its content names it better with a heading.",
		},
		dismissable: {
			description: "A press on the dimmed page closes it.",
		},
		dismissOnEscape: {
			description: "Escape closes it.",
		},
		open: {
			description: "Whether it is showing.",
		},
	},
	presets: {
		default: "Default",
		mustAnswer: "Must be answered",
	},
	events: {
		close: "It closed, by Escape, a press on the page or the page setting open.",
	},
	slots: {
		default: "What the tray holds.",
	},
	demo: {
		open: "Open the tray",
		heading: "Sort by",
		name: "Name",
		date: "Date modified",
		size: "Size",
	},
};
