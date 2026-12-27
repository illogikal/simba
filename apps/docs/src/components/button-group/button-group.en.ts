// The words the docs site shows for <button-group>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Button group",
	description:
		"The buttons a dialog, a form or a card ends with — the ones that belong together and are read as a set.",
	props: {
		size: {
			description:
				"Size of the buttons in the group. S also closes the gaps between them; M leaves each button its own size.",
		},
		vertical: {
			description: "Stacks the buttons in a column, each as wide as the widest.",
		},
		alignment: {
			description: "Where the buttons sit when the group has more room than they need.",
		},
		label: {
			description: "What the buttons are for, read out before them.",
		},
	},
	presets: {
		default: "Default",
		vertical: "Vertical",
		end: "Aligned to the end",
		compact: "Compact",
		large: "Large",
	},
	slots: {
		default: "The buttons.",
	},
	demo: {
		save: "Save",
		cancel: "Cancel",
	},
};
