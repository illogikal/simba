// <page-header> in zh. Keys follow page-header.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "页面标题栏",
	description: "页面标题、一句用途说明，以及同一行的操作。当标题栏自身（而不是窗口）空间不足时，操作会移到标题下方。",
	props: {
		heading: {
			description: "页面标题。",
		},
		description: {
			description: "标题下的一两句话。",
		},
		level: {
			description: "在页面大纲中的标题级别；页面标题即 h1。",
		},
		size: {
			description: "标题大小，采用 Spectrum 的标题字号。",
		},
		divider: {
			description: "整个标题栏下方、与页面之间的一条线。",
		},
	},
	presets: {
		default: "带操作",
		divider: "带分隔线",
		small: "章节大小",
	},
	slots: {
		actions: "页面可执行操作的按钮，位于标题行末尾。",
		default: "标题栏下方的内容：面包屑、标签页。",
	},
	demo: {
		action: "写邮件",
	},
};
