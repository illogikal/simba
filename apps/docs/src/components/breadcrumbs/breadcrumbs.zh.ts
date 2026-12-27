// <breadcrumbs> in zh. Keys follow breadcrumbs.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "面包屑",
	description:
		"页面所处位置的路径：上层的每一步，最后是页面本身。它是一个导航地标，内含一串面包屑，而面包屑就是它的子元素。",
	props: {
		label: {
			description: "导航地标的名称。页面上若有多处导航，没有它屏幕阅读器便无从分辨。",
		},
		compact: {
			description: "更小的字号与更紧的间距，适合放在面板里而非页面上方的路径。",
		},
		multiline: {
			description: "允许路径换行，并把当前页面单独放在一行。",
		},
		size: {
			description: "路径文字的尺寸。simba 自有的扩展：Spectrum 的面包屑只有一种尺寸。",
		},
		separator: {
			description: "两个面包屑之间放什么。simba 自有的扩展；Spectrum 画的是尖角符号。",
		},
		overflow: {
			description: "放不下的面包屑会收进第一个之后的菜单；起点和当前页面保留，选择收起的面包屑会打开它的链接。",
		},
		moreLabel: {
			description: "收起的面包屑所在按钮的名称。",
		},
	},
	presets: {
		default: "默认",
		compact: "紧凑",
		multiline: "多行",
		large: "大",
		slash: "斜杠分隔",
		overflow: "收进菜单",
	},
	demo: {
		home: "首页",
		reports: "报表",
		year: "2026",
		quarter: "第三季度",
	},
	slots: {
		default: "面包屑，作为 `<BreadcrumbItem>` 子元素。最后一个标记 `current`。",
	},
};
