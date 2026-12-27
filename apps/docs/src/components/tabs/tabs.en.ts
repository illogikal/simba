// The words the docs site shows for <tabs>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Tabs",
	description: "A strip of names for the panels of one thing, with one of them open and a line under it.",
	props: {
		selected: {
			description: "Which tab is open, by its key. Empty opens the first one that can be opened.",
		},
		orientation: {
			description:
				"Which way the strip runs, and which side the line sits on. Overflow puts the tabs in a picker, for a narrow space.",
		},
		size: {
			description: "Size of the names in the strip.",
		},
		quiet: {
			description: "No background and no divider, for tabs inside something that already has edges.",
		},
		compact: {
			description: "Tighter, for a strip in a panel or a toolbar.",
		},
		emphasized: {
			description: "The accent color on the line and the open tab, for the main navigation of a page.",
		},
		label: {
			description: "What the strip is for, for a reader meeting it on its own.",
		},
		followFocus: {
			description:
				"Arrowing onto a tab opens it. Off, moving focus only moves focus, which is what you want when a panel costs something to open.",
		},
	},
	presets: {
		overflow: "Overflow",
		default: "Default",
		emphasized: "Emphasized",
		quiet: "Quiet",
		vertical: "Down the side",
		compact: "Compact",
	},
	slots: {
		default: "The tabs.",
	},
	events: {
		change: "A different tab was opened. The detail carries its key.",
	},
	demo: {
		overview: "Overview",
		usage: "Usage",
		billing: "Billing",
	},
};
