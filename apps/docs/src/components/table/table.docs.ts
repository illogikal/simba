import { TABLE_DENSITY, TABLE_SELECTION, TABLE_SIZES, TABLE_SORT } from "simba/table";
import { defineDocs, enumOptions } from "../../docs/spec";

/** The demo's columns by key, for the `sortable` control: tick the ones that sort. */
const COLUMN_KEYS = ["name", "size", "kind"];

const COLUMNS = "name=Name, size=Size, kind=Kind";
const ROWS = [
	"readme.md | 2 KB | Markdown",
	"> Written at the top of the repository.",
	"package.json | 1 KB | JSON",
	"> Every dependency the project is built on.",
	"index.imba | 14 KB | Imba",
	"> Where the library starts.",
	"logo.svg | 900 B | SVG",
	"> The mark in the corner of every page.",
].join("\n");

export const tableDocs = defineDocs({
	id: "table",
	tag: "Table",
	importFrom: "simba/table",
	spectrum: {
		package: "@spectrum-css/table",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-table--docs",
	},
	props: {
		columns: { type: "string", default: "", example: COLUMNS, group: "content" },
		rows: { type: "string", default: "", example: ROWS, group: "content" },
		label: { type: "string", default: "", example: "Files", group: "content" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(TABLE_SIZES) },
		density: { type: "enum", default: "regular", group: "appearance", options: enumOptions(TABLE_DENSITY) },
		quiet: { type: "boolean", default: false, group: "appearance" },
		emphasized: { type: "boolean", default: false, group: "appearance" },
		striped: { type: "boolean", default: false, group: "appearance" },
		plain: { type: "boolean", default: false, group: "behaviour" },
		// The columns that sort, ticked from the demo's keys (`sortable=yes` in code is all of them).
		sortable: {
			type: "string",
			default: "",
			group: "behaviour",
			multiple: true,
			options: enumOptions(COLUMN_KEYS, "raw"),
		},
		sortRows: { type: "boolean", default: true, group: "behaviour" },
		sortColumn: { type: "string", default: "", group: "state" },
		sortDirection: { type: "enum", default: "asc", group: "state", options: enumOptions(TABLE_SORT) },
		selection: { type: "enum", default: "none", group: "behaviour", options: enumOptions(TABLE_SELECTION) },
		selected: { type: "string", default: "", group: "state" },
		expandable: { type: "boolean", default: false, group: "behaviour" },
		expanded: { type: "string", default: "", group: "state" },
		stickyHeader: { type: "boolean", default: false, group: "behaviour" },
		maxHeight: { type: "number", default: 0, min: 0, max: 600, step: 20, group: "appearance" },
	},
	presets: [
		{ id: "default", values: { label: "Files", columns: COLUMNS, rows: ROWS } },
		{
			id: "sortable",
			// Name and Size sort; Kind keeps a plain head
			values: { label: "Files", columns: COLUMNS, rows: ROWS, sortable: "name,size", sortColumn: "name" },
		},
		{
			id: "picking",
			values: {
				label: "Files",
				columns: COLUMNS,
				rows: ROWS,
				selection: "multiple",
				selected: "package.json",
				emphasized: true,
			},
		},
		{
			id: "expandable",
			values: { label: "Files", columns: COLUMNS, rows: ROWS, expandable: true, expanded: "readme.md" },
		},
		{
			id: "sticky",
			values: { label: "Files", columns: COLUMNS, rows: ROWS, stickyHeader: true, maxHeight: 160 },
		},
		{ id: "striped", values: { label: "Files", columns: COLUMNS, rows: ROWS, striped: true } },
		{
			id: "plain",
			values: {
				label: "Files",
				columns: COLUMNS,
				rows: ROWS,
				plain: true,
				sortable: COLUMN_KEYS.join(","),
				striped: true,
			},
		},
		{ id: "compact", values: { label: "Files", columns: COLUMNS, rows: ROWS, density: "compact", quiet: true } },
		{ id: "spacious", values: { label: "Files", columns: COLUMNS, rows: ROWS, density: "spacious", size: "L" } },
	],
	slots: ["default"],
	sample: {
		imports: ["import { TableRow, TableCell } from 'simba/table'"],
		children: ["<TableRow key='readme.md'>", '\t<TableCell> "readme.md"', "\t<TableCell align='right'> \"2 KB\""],
	},
	// A column whose values mean more than their words sorts by a function of its own: a size by
	// how big it is, so 900 B comes before 2 KB, where the words alone would put it after 14 KB.
	binding: {
		code: [
			"const UNITS = { B: 1, KB: 1024, MB: 1024 * 1024 }",
			"const bytes = do(size)",
			"\tconst [number, unit] = size.split(' ')",
			"\tNumber(number) * (UNITS[unit] or 1)",
			"const bySize = { size: do(a, b) bytes(a) - bytes(b) }",
		],
		attribute: "sorts=bySize",
	},
	events: ["sort", "change", "expand"],
});
