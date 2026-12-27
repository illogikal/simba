// <steplist> in zh. Keys follow steplist.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "步骤列表",
	description:
		"表示读者在流程中走到了哪里：结账、向导、分步表单。当前步骤之前的部分显示为已完成，之后的部分显示为待进行。",
	props: {
		steps: {
			description: "各个步骤：每行一个或以逗号分隔；以 `!` 结尾表示该步骤不可跳转。",
		},
		at: {
			description: "读者当前所在的步骤，从零开始计数。",
		},
		showLabels: {
			description: "每个标记下方的文字。关闭后仍保留给屏幕阅读器和工具提示。",
		},
		interactive: {
			description: "允许跳转到各步骤，此时每个标记都是按钮。",
		},
		small: {
			description: "更小的标记和更紧凑的间距，适用于嵌在其他内容里的列表。",
		},
		tooltip: {
			description: "未显示标签时，悬停可显示该步骤的文字。",
		},
		label: {
			description: "整个列表的用途，会作为其名称读出。",
		},
	},
	presets: {
		default: "默认",
		interactive: "可跳转的步骤",
		markersOnly: "仅标记",
		small: "小",
	},
	events: {
		change: "读者切换到了另一个步骤，并带有其序号和文字。",
	},
};
