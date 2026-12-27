// The words the docs site shows for <action-bar>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Action bar",
	description:
		"The bar that slides in when things are selected, saying how many and offering what can be done with them. The actions are its children, usually an action group.",
	props: {
		open: {
			description: "Slides the bar in. Closed, it has no height and nothing in it can be reached.",
		},
		selection: {
			description: "What is selected, in words: “2 selected”. The app counts, the bar shows.",
		},
		label: {
			description:
				"The accessible name of the bar. Without one it falls back to the selection text, which changes as the count does.",
		},
		closeLabel: {
			description: "The accessible name of the close button.",
		},
		emphasized: {
			description: "A darker bar, for when it sits over content rather than under it.",
		},
		sticky: {
			description: "Sticks to the bottom of its container as the page scrolls.",
		},
		fixed: {
			description: "Fixes the bar to the viewport instead of the container.",
		},
		flexible: {
			description: "Fills the width it is given instead of keeping the bar's own maximum width.",
		},
	},
	presets: {
		default: "Default",
		emphasized: "Emphasized",
		flexible: "Flexible",
		closed: "Closed",
	},
	demo: {
		edit: "Edit",
		copy: "Duplicate",
		delete: "Delete",
	},
	slots: {
		default: "What can be done with the selection, usually an `<ActionGroup>`.",
	},
	events: {
		close: "The close button was pressed. Clear the selection — the bar does not.",
	},
};
