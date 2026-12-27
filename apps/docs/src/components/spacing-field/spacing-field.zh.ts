// <spacing-field> in zh. Keys follow spacing-field.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "间距字段",
	description:
		"可以存放变量的长度输入框。步进器只能存数字，而主题化页面中的长度大多不是数字而是名称——因此这是一个背后带有间距刻度的文本字段，输入什么就保留什么。",
	props: {
		clearable: {
			description: "画出清空该字段的叉号。",
		},
		value: {
			description:
				"长度，与输入或选择时完全一致：`12px`、`0`、`auto`、`var(--spectrum-spacing-200)`。绝不会被改写为解析后的值。",
		},
		label: {
			description: "字段上方的文字。",
		},
		placeholder: {
			description: "字段为空时显示。",
		},
		scale: {
			description: "列表提供的 token，每行一个或用逗号分隔。留空则使用 Spectrum 自带的间距刻度。",
		},
		variables: {
			description: "同时提供页面自身声明的变量，仅限解析结果为长度的那些。",
		},
		size: {
			description: "字段及其控件的尺寸。",
		},
		quiet: {
			description: "在使用前不显示边框。",
		},
		sideLabel: {
			description: "标签放在字段旁边而非上方。",
		},
		fullWidth: {
			description: "字段填满其容器。",
		},
		validation: {
			description: "有效、无效，或两者都不是。",
		},
		helpText: {
			description: "字段下方的一行说明。",
		},
		errorText: {
			description: "字段无效时取代帮助文字。",
		},
		required: {
			description: "没有它表单不会提交。",
		},
		readOnly: {
			description: "可显示、可朗读，但不可更改。",
		},
		disabled: {
			description: "字段不可用。",
		},
		name: {
			description: "表单提交该值时使用的名称。",
		},
		resolved: {
			description: "字段中的变量在此处解析成什么。由组件写入。",
		},
		chain: {
			description: "变量到达其值所经过的名称。由组件写入。",
		},
		open: {
			description: "列表是否展开。",
		},
	},
	presets: {
		default: "默认",
		aPlainLength: "普通长度",
		pageVariables: "页面的变量",
		sideLabel: "标签在旁",
		invalid: "无效",
		disabled: "已禁用",
	},
	events: {
		change: "长度已更改。",
		input: "正在输入长度。",
		open: "列表已展开或收起。",
	},
};
