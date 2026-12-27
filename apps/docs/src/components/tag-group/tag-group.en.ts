// The words the docs site shows for <tag-group>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Tag group",
	description:
		"Multiple tags laid out in a row, wrapping onto the next line as they run out of room. The group is one tab stop, and the arrow keys move between the tags inside it; Backspace takes one away where the group says they can be.",
	props: {
		invalid: {
			description:
				"Every tag in Spectrum's invalid style, for a list the form turned down as a whole. Tags written as children say for themselves.",
		},
		tags: {
			description: "The tags, one per line or separated by commas.",
		},
		label: {
			description: "What the group is of, read out with it.",
		},
		size: {
			description: "Size of every tag in the group.",
		},
		removable: {
			description: "Gives every tag a cross.",
		},
		selection: {
			description: "Whether tags can be picked, and how many at once.",
		},
		selected: {
			description: "Which tags are picked, by the same names as the tags.",
		},
		emphasized: {
			description: "Draws picked tags in the accent color rather than grey.",
		},
		disabled: {
			description: "Greys the whole group out.",
		},
		active: {
			description: "Which tag the arrow keys are on.",
		},
	},
	presets: {
		invalid: "Invalid",
		default: "Default",
		removable: "With crosses",
		picking: "Multiple",
		oneAtATime: "Single",
		small: "Small",
		disabled: "Disabled",
	},
	slots: {
		default: "`<Tag>` children, in place of the words in tags.",
	},
	events: {
		change: "When a tag is picked or unpicked, with everything now picked.",
		remove: "When a tag's cross is pressed, with what is left.",
	},
};
