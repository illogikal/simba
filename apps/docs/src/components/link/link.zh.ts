// <link> in zh. Keys follow link.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "链接",
	description: "正文里通向别处的一两个词。指向本应用的链接交给路由，页面不会重新加载；其余的就是普通锚点。",
	props: {
		label: {
			description: "作为链接的那几个字。",
		},
		href: {
			description: "通向哪里。",
		},
		target: {
			description: "在哪个窗口打开。_blank 会新开一个标签页，并加上 rel=noopener。",
		},
		download: {
			description: "以这个名字保存文件，而不是打开它。",
		},
		variant: {
			description: "蓝色，或与周围文字同色。",
		},
		treatment: {
			description: "不论主题都用白或黑，用于图片上的链接。",
		},
		quiet: {
			description: "指针移上去之前不画下划线。不适合正文段落里的链接。",
		},
		active: {
			description: "这就是当前所在的页面。",
		},
		disabled: {
			description: "已停用：文字照旧，但不进入 Tab 顺序，按 Enter 也没有反应。",
		},
	},
	presets: {
		default: "默认",
		inText: "在段落里",
		quiet: "安静",
		external: "外部站点",
		current: "当前页面",
		disabled: "已停用",
	},
	slots: {
		default: "不用 `label` 传入时的文字。",
	},
};
