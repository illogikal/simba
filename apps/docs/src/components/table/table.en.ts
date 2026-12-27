// The words the docs site shows for <table>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Table",
	description:
		"Columns of values, with a head that can be sorted, rows that can be ticked, and rows that open for more underneath them. A column sorts as people read, or by a function the page gives it.",
	props: {
		columns: {
			description: "The columns, written as 'key=Name' one after another.",
		},
		rows: {
			description:
				"The rows, one per line, cells separated by a bar. A line beginning with > is the detail of the row above it.",
		},
		label: {
			description: "What the table is of, read out with it.",
		},
		size: {
			description: "Size of the text in the table.",
		},
		density: {
			description: "How tall the rows are. Compact fits more on a screen; spacious is easier to read across.",
		},
		quiet: {
			description: "No outline around the whole table, for one that sits inside a panel of its own.",
		},
		emphasized: {
			description: "Draws ticked rows in the accent color rather than grey.",
		},
		striped: {
			description: "Shades every other row, so a wide row is easy to follow across the table.",
		},
		plain: {
			description:
				"A table of data to read rather than a grid to work in: a screen reader hears a table with cells and row headers, not a grid that expects arrow keys and ticking. Sorting still works; ticking rows doesn't.",
		},
		sortable: {
			description:
				"Lets the columns be sorted: pressing a column's head sorts the rows by it, and pressing it again turns them round. Give the keys of some columns instead (`sortable='name, size'`) and only those sort; the other heads stay plain.",
		},
		sortRows: {
			description:
				"Whether the table reorders its own rows when sorted. Turn it off for a page that sorts them itself, on a server say, and only wants to hear which column and which way.",
		},
		sortColumn: {
			description: "Which column is sorted, by its key.",
		},
		sortDirection: {
			description: "Which way that column is sorted.",
		},
		selection: {
			description: "Whether rows can be ticked, and how many at once.",
		},
		selected: {
			description: "Which rows are ticked, by their keys.",
		},
		expandable: {
			description: "Lets rows open for their detail underneath them.",
		},
		expanded: {
			description: "Which rows are open, by their keys.",
		},
		stickyHeader: {
			description: "Keeps the head in place as the body scrolls under it. It needs a height to scroll inside.",
		},
		maxHeight: {
			description: "How tall the table may grow before it scrolls. 0 is as tall as it likes.",
		},
	},
	presets: {
		default: "Default",
		sortable: "Sortable columns",
		picking: "Rows can be ticked",
		expandable: "Rows that open",
		sticky: "Head stays put",
		striped: "Striped rows",
		plain: "A table to read",
		compact: "Compact and quiet",
		spacious: "Spacious",
	},
	slots: {
		default: "`<TableRow>` and `<TableCell>` children, in place of the rows in rows.",
	},
	events: {
		sort: "When a column's head is pressed, with the column and which way it is now sorted.",
		change: "When a row is ticked or unticked, with every row now ticked.",
		expand: "When a row is opened or shut, with every row now open.",
	},
};
