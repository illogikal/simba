// The words the docs site shows for <divider>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Divider",
	description: "The rule that separates one part of a page from the next, with words in the middle if it needs them.",
	props: {
		size: {
			description: "How heavy the rule is.",
		},
		vertical: {
			description: "Stands vertical, between two things side by side.",
		},
		static: {
			description: "Holds its color over a picture or a block of color, where the page's own would be lost.",
		},
		label: {
			description:
				"Words in the middle of the rule. Without them the rule is hidden from a screen reader, since a line is not something to read out.",
		},
	},
	presets: {
		default: "Default",
		large: "Large",
		small: "Small",
		labelled: "With words in the middle",
		vertical: "Vertical",
	},
};
