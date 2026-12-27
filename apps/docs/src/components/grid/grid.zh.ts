// <grid> in zh. Keys follow grid.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Grid",
	description: "将子元素排成多列：固定列数、尽量多列，或自定义列宽。当它自身（而不是窗口）空间不足时，可以堆叠成一列。",
	props: {
		columns: {
			description: "列数（'3'）、按 minItemWidth 尽量多排的 'auto'，或直接写列（'2fr 1fr'）。",
		},
		minItemWidth: {
			description: "columns 为 'auto' 时每列的最小宽度：CSS 长度或像素数。",
		},
		gap: {
			description: "单元格之间的间距，写法同 Flex。",
		},
		rowGap: {
			description: "行间距，与 gap 不同时才设置。",
		},
		align: {
			description: "单元格在行内的对齐方式。",
		},
		stackBelow: {
			description: "低于这个宽度（网格自身的，而非窗口的）时变为一列。CSS 长度或像素数。",
		},
		list: {
			description: "子元素成为列表项，屏幕阅读器会计数。",
		},
		label: {
			description: "网格或列表的名称，会被朗读。",
		},
	},
	slots: {
		default: "要分列排列的子元素。",
	},
	presets: {
		default: "尽量多列",
		three: "三列",
		split: "会堆叠的分栏",
		sidebar: "固定加弹性",
	},
};
