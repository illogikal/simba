// <alert-dialog> in zh. Keys follow alert-dialog.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "警示对话框",
	description:
		"页面需要等待回答的问题或警告，例如“删除 3 个文件？”，附几句说明和最多三个按钮。按 Esc 会取消；点击变暗的页面不起作用。在代码中可用 confirm() 提问并等待回答。",
	props: {
		variant: {
			description:
				"Spectrum 的类型：确认（强调按钮）、信息、警告和错误（描边按钮；警告和错误带标记），或破坏性（红色按钮，焦点从取消开始）。",
		},
		heading: {
			description: "问题本身，也是屏幕阅读器读到的对话框名称。",
		},
		content: {
			description: "标题下的文字，作为屏幕阅读器读到的说明。子元素会替换它。",
		},
		primaryLabel: {
			description: "对话框所要的回答：放在最后，最为醒目。",
		},
		secondaryLabel: {
			description: "主回答之前的第二个回答。留空则没有。",
		},
		cancelLabel: {
			description: "不回答而退出的按钮，放在最前。留空则没有。",
		},
		dismissOnEscape: {
			description: "按 Esc 取消。若必须用按钮回答，请关闭此项。",
		},
		open: {
			description: "是否显示。每个按钮都会关闭它。",
		},
	},
	presets: {
		default: "确认",
		information: "信息",
		warning: "警告",
		error: "错误",
		destructive: "破坏性",
	},
	events: {
		primary: "主按钮被按下。",
		secondary: "次按钮被按下。",
		cancel: "取消按钮或 Esc 被按下。",
		close: "已关闭；detail 中的 answer 为 primary、secondary 或 cancel。",
	},
	slots: {
		default: "标题下的文字，代替 content。",
	},
	demo: {
		open: "打开对话框",
		ask: "用 confirm() 提问",
		answer: "回答：",
	},
};
