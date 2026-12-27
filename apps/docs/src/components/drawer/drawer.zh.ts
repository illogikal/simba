// <drawer> in zh. Keys follow drawer.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "抽屉",
	description: "从窗口某一边滑进来的面板，用来放该在页面旁边、而不是压在页面上的设置或细节。",
	props: {
		open: {
			description: "抽屉正显示着。",
		},
		side: {
			description: "从哪一边滑进来。起始边与结束边随阅读方向。",
		},
		size: {
			description: "从那一边伸进来多远。",
		},
		heading: {
			description: "顶部那行，说明里面放的是什么。",
		},
		content: {
			description: "抽屉说的话。",
		},
		dismissable: {
			description: "加上关闭叉号，并允许按抽屉外处关掉。",
		},
		modal: {
			description: "压暗页面，在关上之前把键盘留在抽屉内。",
		},
		dismissOnEscape: {
			description: "按 Escape 关闭抽屉。",
		},
		label: {
			description: "抽屉的用途，给看不到标题的人。",
		},
		closeLabel: {
			description: "关闭叉号叫什么。",
		},
	},
	presets: {
		default: "默认",
		start: "从起始边",
		bottom: "从下方",
		large: "大",
	},
	slots: {
		default: "抽屉里放的东西。",
		footer: "底部那行，放按钮。",
	},
	events: {
		close: "抽屉关上了。详情里说明是被什么关上的。",
	},
	demo: {
		open: "显示抽屉",
		done: "完成",
	},
};
