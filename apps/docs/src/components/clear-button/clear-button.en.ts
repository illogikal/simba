// The words the docs site shows for <clear-button>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Clear button",
	description:
		"The little round cross that empties a field, dismisses a tag, or takes a picture back out of an upload.",
	props: {
		label: {
			description: "What it clears. The button is a cross and no words, so without this it says nothing.",
		},
		size: {
			description: "Size of the button and its cross.",
		},
		treatment: {
			description: "Standard for the page, over background for a color or picture, static white for a dark surface.",
		},
		quiet: {
			description: "Drops the round background until the pointer is on it.",
		},
		disabled: {
			description: "The button cannot be pressed.",
		},
	},
	presets: {
		default: "Default",
		quiet: "Quiet",
		overBackground: "Over a background",
		disabled: "Disabled",
	},
};
