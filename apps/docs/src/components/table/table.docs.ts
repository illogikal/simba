import { TABLE_DENSITY, TABLE_SELECTION, TABLE_SIZES, TABLE_SORT } from "simba/table";
import { defineDocs, enumOptions } from "../../docs/spec";

const COLUMNS = "name=Name, size=Size, kind=Kind";
const ROWS = [
	"readme.md | 2 KB | Markdown",
	"> Written at the top of the repository.",
	"package.json | 1 KB | JSON",
	"> Every dependency the project is built on.",
	"index.imba | 14 KB | Imba",
	"> Where the library starts.",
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
		sortable: { type: "boolean", default: false, group: "behaviour" },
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
			values: { label: "Files", columns: COLUMNS, rows: ROWS, sortable: true, sortColumn: "name" },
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
		{ id: "compact", values: { label: "Files", columns: COLUMNS, rows: ROWS, density: "compact", quiet: true } },
		{ id: "spacious", values: { label: "Files", columns: COLUMNS, rows: ROWS, density: "spacious", size: "L" } },
	],
	slots: ["default"],
	sample: {
		imports: ["import { TableRow, TableCell } from 'simba/table'"],
		children: ["<TableRow key='readme.md'>", '\t<TableCell> "readme.md"', "\t<TableCell align='right'> \"2 KB\""],
	},
	binding: {
		code: ["def reorder column, direction", "\tfiles = sortFiles(files, column, direction)"],
		attribute: "@sort=(do reorder($1.detail.column, $1.detail.direction))",
	},
	events: ["sort", "change", "expand"],
	mods: ["--mod-table-header-background-color", "--mod-table-border-color"],
});
