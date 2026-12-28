// The words the docs site shows for <action-group>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Action group",
	description:
		"A row — or a column — of action buttons that belong together: a toolbar. The buttons are its children, and each keeps its own state; the group arranges them, names the set, and lets the arrow keys move between them.",
	props: {
		emphasized: {
			description:
				"Every button in the group shows its selected state in the accent color, as if each had `emphasized`.",
		},
		static: {
			description:
				"Every button in the group in Spectrum's static white or black, for a toolbar on a photo or a colored banner. A button with a `static` of its own keeps it.",
		},
		iconOnly: {
			description: "Every button shows its icon alone; its label stays as its accessible name.",
		},
		disabled: {
			description: "Disables every button in the group at once.",
		},
		label: {
			description: "The group's accessible name. A toolbar of icon buttons says nothing about itself without one.",
		},
		size: {
			description: "Size of the group's spacing. Give the buttons the same size.",
		},
		role: {
			description:
				"A toolbar is a set of controls acting on something, and answers to the arrow keys; a group is a plain container.",
		},
		vertical: {
			description: "Stacks the buttons in a column instead of a row.",
		},
		compact: {
			description: "Joins the buttons into one shared outline, with no gaps between them.",
		},
		quiet: {
			description: "Drops the buttons' background until they are hovered.",
		},
		justified: {
			description: "Stretches the buttons to fill the row.",
		},
		showLabels: {
			description:
				"Shows the buttons' text as well as their icons. A control for this demo, not a prop of the group — each button decides for itself with `hideLabel`.",
		},
		tooltips: {
			description:
				"An icon-only button shows its label in a tooltip on hover and focus. Off for a page that sets its own.",
		},
		overflow: {
			description:
				"A row too narrow for its buttons folds them from the end into a More menu, rather than wrapping. The demo is held to 200px while this is on.",
		},
		moreLabel: {
			description: "What the More menu is called. Empty is simba's own word, in the page's language.",
		},
	},
	presets: {
		default: "Default",
		compact: "Compact",
		quiet: "Quiet",
		vertical: "Vertical",
		justified: "Justified",
		withText: "With text",
		withTextCompact: "With text, compact",
		overflow: "Folding into More",
	},
	demo: {
		bold: "Bold",
		italic: "Italic",
		underline: "Underline",
	},
	slots: {
		default: "The buttons of the group, each with `item` set.",
	},
};
