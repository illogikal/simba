// The words the docs site shows for <miller-columns>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Miller columns",
	description:
		"A tree walked sideways: each column lists what the row picked in the column before it holds, so the whole path from the top stays on screen.",
	props: {
		items: {
			description: "The tree: rows with rows under them.",
		},
		path: {
			description: "Which row is picked in each column, from the left. Written as the reader walks it.",
		},
		selected: {
			description:
				"The rows ticked, when it is selectable. Ticking a folder ticks everything it holds, and a folder is ticked itself only when all of it is.",
		},
		label: {
			description: "What the whole thing is called, for a screen reader.",
		},
		selectable: {
			description: "A tick on every row, for picking multiple things rather than walking to one.",
		},
		columnWidth: {
			description: "How wide each column is.",
		},
		height: {
			description: "How tall the columns are.",
		},
	},
	presets: {
		default: "Default",
		selectable: "With ticks",
		narrowColumns: "Narrow columns",
		tall: "Tall",
	},
	events: {
		choose: "A row was picked, with its column, its value and the path to it.",
		select: "A row was ticked or unticked.",
	},
	demo: {
		projects: "Projects",
		twentySix: "2026",
		twentyFive: "2025",
		music: "Music",
	},
};
