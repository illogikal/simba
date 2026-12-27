// <pagination> in zh. Keys follow pagination.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "分页",
	description: "走过一屏装不下的列表的办法，Spectrum 的三种样子：上一页和下一页、输入页码的框，或者每页一个按钮。",
	props: {
		variant: {
			description: "画三种中的哪一种。",
		},
		page: {
			description: "正在看的页，从 1 开始数。",
		},
		total: {
			description: "一共有几页。",
		},
		size: {
			description: "按钮的大小。",
		},
		label: {
			description: "整个控件叫什么，供屏幕阅读器使用。",
		},
		siblings: {
			description: "当前页两侧各画几个页码按钮，再往外就是省略号。",
		},
		previousLabel: {
			description: "去上一页的按钮叫什么。",
		},
		nextLabel: {
			description: "去下一页的按钮叫什么。",
		},
		pageLabel: {
			description: "页码输入框叫什么，供屏幕阅读器使用。",
		},
		ofLabel: {
			description: "页码和总页数之间的那个词。",
		},
		disabled: {
			description: "已停用：按不动也输不了。",
		},
	},
	presets: {
		default: "默认",
		explicit: "输入页码",
		numbered: "每页一个按钮",
		fewPages: "页数不多",
		disabled: "已停用",
	},
	events: {
		change: "页码变了。",
	},
};
