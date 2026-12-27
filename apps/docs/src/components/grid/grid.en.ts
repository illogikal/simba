// The words the docs site shows for <grid>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Grid",
	description:
		"Lays its children out in columns: a number of them, as many as fit, or ones you size. It can stack into one column when it, not the window, runs out of room.",
	props: {
		columns: {
			description:
				"How many columns ('3'), 'auto' for as many as fit at minItemWidth, or the columns themselves ('2fr 1fr').",
		},
		minItemWidth: {
			description: "The least width of a column when columns is 'auto': any CSS length, or pixels.",
		},
		gap: {
			description: "The room between cells, as Flex takes it.",
		},
		rowGap: {
			description: "The room between rows, when it differs from gap.",
		},
		align: {
			description: "How the cells line up in their rows.",
		},
		stackBelow: {
			description:
				"Below this width – the grid's own, not the window's – the columns become one. Any CSS length, or pixels.",
		},
		list: {
			description: "The children are the items of a list, which a screen reader counts.",
		},
		label: {
			description: "What the grid or list is called, read out as its name.",
		},
	},
	slots: {
		default: "The children to lay out in columns.",
	},
	presets: {
		default: "As many as fit",
		three: "Three columns",
		split: "Split that stacks",
		sidebar: "Fixed and flexible",
	},
};
