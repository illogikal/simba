// The words the docs site shows for <split-button>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	demo: {
		acted: "Saved",
		copy: "Save a copy",
		template: "Save as template",
		export: "Export as PDF",
	},
	name: "Split button",
	description:
		"One button that does the usual thing, joined to a smaller one that opens the rest. Two buttons rather than one with two jobs: a reader expects the main half to act, not to open a list.",
	props: {
		label: {
			description: "What the main half says, and what it does.",
		},
		icon: {
			description: "A workflow icon's name, drawn before the words on the main half.",
		},
		variant: {
			description: "Color and meaning, the same set the Button has.",
		},
		treatment: {
			description: "Filled or outlined, as on the Button.",
		},
		size: {
			description: "Size of both halves.",
		},
		side: {
			description: "Which end the chevron sits on.",
		},
		open: {
			description: "Whether the list is up.",
		},
		disabled: {
			description: "Neither half can be pressed.",
		},
		actionDisabled: {
			description:
				"The main half is off while the list stays open for business — a page with nothing to do by default but plenty to choose from.",
		},
		menuLabel: {
			description: "What the chevron half is called, for a screen reader.",
		},
	},
	presets: {
		default: "Default",
		secondary: "Secondary, outlined",
		left: "Chevron on the left",
		actionOff: "Main half off",
		disabled: "Disabled",
	},
	slots: {
		default: "What the chevron opens: a Menu, or anything else.",
	},
	events: {
		action: "The main half was pressed.",
		select: "A row in the list was picked; the list shuts behind it.",
		open: "The list opened or shut.",
	},
};
