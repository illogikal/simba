// <flex> in zh. Keys follow flex.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Flex",
	description: "将子元素排成一行或一列，并在其间留出间距。它没有自己的 store，开销与 div 相当。",
	props: {
		direction: {
			description: "子元素排成一行还是一列。",
		},
		gap: {
			description: "子元素之间的间距：Spectrum 间距编号（'300'）或任意 CSS 间距值（'1rem'、'clamp(…)'）。",
		},
		align: {
			description: "子元素在交叉方向上的对齐方式。",
		},
		justify: {
			description: "子元素沿主方向如何分配空间。",
		},
		wrap: {
			description: "放不下的子元素换到下一行。",
		},
		inline: {
			description: "嵌在一行文字中，宽度随子元素，而不是独占一行。",
		},
		padding: {
			description: "边缘内侧的间距，写法同 gap；可写最多四个值，如 CSS padding。",
		},
		list: {
			description: "子元素成为列表项，屏幕阅读器会计数。",
		},
		label: {
			description: "组或列表的名称，会被朗读。",
		},
	},
	slots: {
		default: "要排列的子元素。",
	},
	presets: {
		default: "默认",
		column: "列",
		toolbar: "两端分开",
		wrapping: "换行",
		css: "CSS 值",
	},
};
