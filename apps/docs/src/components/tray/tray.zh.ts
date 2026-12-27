// <tray> in zh. Keys follow tray.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "托盘",
	description:
		"从窗口底部滑上、覆盖在变暗页面上的面板，用于在大屏幕上会放进 Popover 或对话框的内容：菜单、选择器、简短表单。竖屏时与窗口同宽，横屏时为 375px。",
	props: {
		label: {
			description: "屏幕阅读器读到的托盘名称。在内容中放标题更好。",
		},
		dismissable: {
			description: "点击变暗的页面会关闭它。",
		},
		dismissOnEscape: {
			description: "按 Esc 关闭它。",
		},
		open: {
			description: "是否显示。",
		},
	},
	presets: {
		default: "默认",
		mustAnswer: "必须回答",
	},
	events: {
		close: "已关闭：按了 Esc、点击了页面，或页面设置了 open。",
	},
	slots: {
		default: "托盘中的内容。",
	},
	demo: {
		open: "打开托盘",
		heading: "排序方式",
		name: "名称",
		date: "修改日期",
		size: "大小",
	},
};
