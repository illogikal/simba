// The words the docs site shows for <close-button>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Close button",
	description:
		"The cross that dismisses something: a dialog, a toast, an action bar. It carries no text, so its label is read out instead.",
	props: {
		size: {
			description: "Size of the button, matched to what it sits in.",
		},
		static: {
			description:
				"Fixes the colors for a colored or photographic background, where the theme's own would be unreadable.",
		},
		disabled: {
			description: "Takes the button out of use, for both pointer and keyboard.",
		},
		label: {
			description: "The accessible name. The button shows no text, so this is all a screen reader has.",
		},
	},
	presets: {
		default: "Default",
		small: "Small",
		staticWhite: "On a dark background",
		staticBlack: "On a light background",
		disabled: "Disabled",
	},
	events: {
		click: "The button was pressed.",
	},
};
