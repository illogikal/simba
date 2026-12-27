// <split-button> in zh. Keys follow split-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	demo: {
		acted: "已保存",
		copy: "保存副本",
		template: "另存为模板",
		export: "导出为 PDF",
	},
	name: "拆分按钮",
	description:
		"一个执行常用操作的按钮，与一个打开其余操作的小按钮相连。用两个按钮而非一个按钮兼两职：读者期待主按钮执行操作，而不是打开列表。",
	props: {
		label: {
			description: "主按钮显示的文字，也是它执行的操作。",
		},
		icon: {
			description: "工作流图标名称，绘制在主按钮文字之前。",
		},
		variant: {
			description: "颜色与含义，与按钮相同的一套。",
		},
		treatment: {
			description: "填充或描边，与按钮一致。",
		},
		size: {
			description: "两个按钮的尺寸。",
		},
		side: {
			description: "尖角箭头位于哪一端。",
		},
		open: {
			description: "列表是否展开。",
		},
		disabled: {
			description: "两个按钮都无法按下。",
		},
		actionDisabled: {
			description: "仅停用主按钮，列表仍可使用：适用于默认无操作但选项很多的场景。",
		},
		menuLabel: {
			description: "箭头按钮的名称，供屏幕阅读器读出。",
		},
	},
	presets: {
		default: "默认",
		secondary: "次要、描边",
		left: "箭头在左",
		actionOff: "停用主按钮",
		disabled: "禁用",
	},
	slots: {
		default: "箭头所打开的内容：Menu 或其他任何内容。",
	},
	events: {
		action: "主按钮被按下。",
		select: "选择了列表中的某一行，列表随之关闭。",
		open: "列表打开或关闭。",
	},
};
