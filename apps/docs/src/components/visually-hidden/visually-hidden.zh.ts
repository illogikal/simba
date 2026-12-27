// <visually-hidden> in zh. Keys follow visually-hidden.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "视觉隐藏",
	description:
		"屏幕阅读器会读、页面不显示的文字：复选框列的名称、图标的作用。设置 focusable 后，Tab 到达时会显示，就像跳转链接那样。",
	props: {
		focusable: {
			description: "内部有键盘焦点时显示，例如“跳到正文”链接。",
		},
	},
	slots: {
		default: "要隐藏的文字或链接。",
	},
	presets: {
		default: "隐藏文字",
		skipLink: "跳转链接",
	},
	demo: {
		note: "这里什么也看不到，但屏幕阅读器会读出“三条新消息”。",
		hidden: "三条新消息",
		tab: "按 Tab：下面的链接在获得焦点时出现。",
		skip: "跳到正文",
	},
};
