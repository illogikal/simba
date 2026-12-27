// <table> in zh. Keys follow table.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "表格",
	description:
		"由若干列值组成，表头可排序，行可勾选，也可展开显示下方的更多内容。列按人们阅读的方式排序，或按页面提供的函数排序。",
	props: {
		columns: {
			description: "各列，依次写成“键=名称”。",
		},
		rows: {
			description: "各行，一行一条，单元格以竖线分隔。以 > 开头的一行是上一行的详情。",
		},
		label: {
			description: "这张表是关于什么的，朗读时一并读出。",
		},
		size: {
			description: "表格内文字的大小。",
		},
		density: {
			description: "行高。紧凑能在一屏里放更多；宽松则横着更好读。",
		},
		quiet: {
			description: "去掉整张表的外框，适合已经位于某个面板内的表格。",
		},
		emphasized: {
			description: "已勾选的行用强调色而非灰色。",
		},
		striped: {
			description: "隔行着色，便于横向阅读较宽的行。",
		},
		plain: {
			description:
				"用于阅读的数据表，而不是用于操作的网格：屏幕阅读器读到的是带单元格和行标题的表格，而不是需要方向键和勾选的网格。排序仍然可用，勾选行则不可用。",
		},
		sortable: {
			description:
				"允许对列排序：按下列标题会按该列对行排序，再按一次则反转顺序。也可以只给出部分列的键（`sortable='name, size'`），这样只有这些列可排序，其余标题保持不变。",
		},
		sortRows: {
			description:
				"排序时表格是否自行重新排列行。如果页面自己排序（例如在服务器上），只想知道是哪一列、哪个方向，请关闭它。",
		},
		sortColumn: {
			description: "当前按哪一列排序，用键指定。",
		},
		sortDirection: {
			description: "该列朝哪个方向排序。",
		},
		selection: {
			description: "行是否可勾选，以及一次可勾选几行。",
		},
		selected: {
			description: "哪些行已勾选，用键指定。",
		},
		expandable: {
			description: "让行可以在下方展开其详情。",
		},
		expanded: {
			description: "哪些行已展开，用键指定。",
		},
		stickyHeader: {
			description: "表体滚动时表头留在原处。它需要一个可供滚动的高度。",
		},
		maxHeight: {
			description: "表格开始滚动前可以长到多高。0 表示不限。",
		},
	},
	presets: {
		default: "默认",
		sortable: "可排序的列",
		picking: "可勾选的行",
		expandable: "可展开的行",
		sticky: "表头固定",
		striped: "斑马纹行",
		plain: "用于阅读的表格",
		compact: "紧凑而简洁",
		spacious: "宽松",
	},
	slots: {
		default: "`<TableRow>` 与 `<TableCell>` 子元素，取代 rows 中的各行。",
	},
	events: {
		sort: "按下某列表头时触发，附带该列与当前排序方向。",
		change: "勾选或取消勾选某行时触发，附带当前所有已勾选的行。",
		expand: "展开或收起某行时触发，附带当前所有已展开的行。",
	},
};
