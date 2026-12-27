// <clickout> in zh. Keys follow clickout.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "外部点击",
	description: "当按压落在它所包裹的范围之外时通知页面——每个可关闭的东西都需要的那一小块。",
	props: {
		enabled: {
			description: "不把包裹从页面里拿掉，只是停止监听。",
		},
		on: {
			description: "响应哪一下：按下时，还是松开时。",
		},
		includeBlur: {
			description: "把另一个框架里的按压或切换标签页也算作外部按压。",
		},
	},
	presets: {
		default: "默认",
		onClick: "点击时",
		withBlur: "含失焦",
		off: "关闭",
	},
	slots: {
		default: "用来判断内外的那块内容。",
	},
	demo: {
		panel: "请点我外面",
		inside: "上次按压：内部",
		outside: "上次按压：外部",
		waiting: "还没有按压",
		off: "未在监听",
	},
};
