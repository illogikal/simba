// The words the docs site shows for <skeleton>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Skeleton",
	description:
		"Grey shapes where content will be while it loads, so the page keeps its shape and nothing jumps when the content arrives.",
	props: {
		variant: {
			description: "What the shapes stand in for: lines of text, rows of a table, or cards side by side.",
		},
		count: {
			description: "How many lines, rows or cards.",
		},
		label: {
			description: "What is loading, read out once to a screen reader. The shapes themselves are not read.",
		},
		animated: {
			description: "The shapes pulse. They stay still for a reader who asked their system for less motion.",
		},
	},
	presets: {
		default: "Default",
		table: "Table rows",
		cards: "Cards",
		still: "Still",
	},
};
