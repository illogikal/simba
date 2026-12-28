// <text-area> in zh. Keys follow text-area.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "文本区域",
	description:
		"多行输入，名称在上方或旁边，说明在下方。可以拖动放大，也可以随文字增长——每次按键后它都会重新量一次自己的高度。",
	props: {
		clearable: {
			description: "在右上角画出清空内容的叉号。默认关闭。",
		},
		label: {
			description: "该区域的名称，朗读时一并读出。",
		},
		placeholder: {
			description: "空白时显示的灰色文字，开始输入后便消失。",
		},
		value: {
			description: "区域中的内容。",
		},
		size: {
			description: "区域大小。",
		},
		rows: {
			description: "书写前先按几行绘制。0 表示交给 Spectrum 的最小高度。",
		},
		grows: {
			description: "随文字增长，而不是在固定高度内滚动。",
		},
		resize: {
			description: "读者可朝哪个方向拖动放大。会自动增长的区域和安静样式的区域都不可拖动。",
		},
		quiet: {
			description: "画成一条下划线，而非方框。",
		},
		sideLabel: {
			description: "将名称放在区域旁边，而非上方。",
		},
		fullWidth: {
			description: "占满可用宽度。",
		},
		validation: {
			description: "内容是否已校验，以及结果如何。",
		},
		helpText: {
			description: "区域下方说明期望输入什么的文字。",
		},
		errorText: {
			description: "内容有误时显示在区域下方的文字，取代说明。",
		},
		maxLength: {
			description: "最多接受的字符数。0 表示不限。",
		},
		showCount: {
			description: "在名称一行末尾显示还剩多少字符。",
		},
		required: {
			description: "标记为必填。",
		},
		readOnly: {
			description: "显示内容但不接受输入。",
		},
		disabled: {
			description: "置灰并不接受输入。",
		},
		name: {
			description: "表单提交时使用的名称。",
		},
	},
	presets: {
		default: "默认",
		counted: "带计数",
		grows: "随文字增长",
		invalid: "校验不通过",
		quiet: "简洁",
		fixed: "固定高度",
		readOnly: "只读",
		disabled: "已禁用",
	},
	events: {
		input: "每次按键时，附带区域当前的内容。",
		change: "输入结束时，附带区域的内容。",
	},
	slots: {
		contextualHelp: "显示在标签之后（标签之外）的 ContextualHelp（ⓘ），这样它的按钮不会被当作字段名称的一部分读出。",
	},
};
