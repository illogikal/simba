// <dialog> in zh. Keys follow dialog.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "对话框",
	description: "浮在页面之上、等人回答的窗口：确认、填写，或是必须先看到的提醒。",
	props: {
		open: {
			description: "对话框正显示着。",
		},
		size: {
			description: "对话框有多宽，最大可占满窗口。",
		},
		heading: {
			description: "顶部那行，说明问的是什么。",
		},
		header: {
			description: "标题旁的第二行，放步骤或日期。",
		},
		content: {
			description: "对话框说的话。",
		},
		footer: {
			description: "底部那行，挨着按钮。",
		},
		dismissable: {
			description: "加上关闭叉号，并允许按框外处关掉。buttons 插槽里的按钮也照样显示。",
		},
		divider: {
			description: "在标题下画一条横线。",
		},
		modal: {
			description: "压暗页面，在得到回答前把键盘留在框内。",
		},
		dismissOnEscape: {
			description: "按 Escape 关闭对话框。",
		},
		label: {
			description: "对话框的用途，给看不到标题的人。",
		},
		closeLabel: {
			description: "关闭叉号叫什么。",
		},
	},
	presets: {
		default: "默认",
		dismissable: "带关闭叉号",
		small: "小",
		takeover: "占满窗口",
	},
	slots: {
		default: "对话框说的话。",
		hero: "标题上方横贯整宽的图。",
		buttons: "右下角的按钮。",
	},
	events: {
		close: "对话框关上了。详情里说明是被什么关上的。",
	},
	demo: {
		open: "显示对话框",
		cancel: "取消",
		confirm: "确认",
	},
};
