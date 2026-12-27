// <container> in zh. Keys follow container.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "容器",
	description: "把内容限制在易读的宽度，两侧留白。S 适合阅读栏，M 适合表单页，L 适合带表格的页面；也可自定宽度。",
	props: {
		size: {
			description: "内容最多可以多宽。",
		},
		maxWidth: {
			description: "代替 size 的自定宽度：CSS 长度或像素数。",
		},
		padding: {
			description: "两侧留白，窄窗口时只剩这部分。",
		},
		centered: {
			description: "居中，而不是靠起始边。",
		},
	},
	presets: {
		default: "宽页面",
		reading: "阅读栏",
		own: "自定宽度",
	},
	slots: {
		default: "页面内容。",
	},
	demo: {
		content: "内容",
	},
};
