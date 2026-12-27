// <radio> in zh. Keys follow radio.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "单选按钮组",
	description: "一组单选按钮：一个问题，一个答案。组负责保存取值，并让每个按钮拥有相同的尺寸与样式。",
	props: {
		label: {
			description: "整组所询问的内容。会作为组的名称读出。",
		},
		value: {
			description: "被选中按钮的值。",
		},
		horizontal: {
			description: "按钮横向排列而非纵向。",
		},
		size: {
			description: "按钮及其文字的尺寸。",
		},
		emphasized: {
			description: "当选择较为重要时，Spectrum 使用的强调圆点。",
		},
		validation: {
			description: "页面判定该答案正确或错误。绘制描边并告知屏幕阅读器。",
		},
		readOnly: {
			description: "可见、可读出，但不可更改。与禁用不同，它仍在 Tab 顺序中。",
		},
		disabled: {
			description: "无法作答。",
		},
		required: {
			description: "将该问题标记为必答。",
		},
		name: {
			description: "表单提交时每个按钮使用的名称。留空时由组自动生成。",
		},
		sideLabel: {
			description: "标签放在按钮旁边而非上方。",
		},
		helpText: {
			description: "组下方的文字：说明期望的内容。",
		},
		errorText: {
			description: "无效时显示在组下方的文字，替代帮助文字。",
		},
	},
	presets: {
		default: "默认",
		horizontal: "横向排列",
		emphasized: "强调",
		invalid: "无效",
		readOnly: "只读",
	},
	slots: {
		default: "按钮（Radio），每个都有自己的标签和值。",
	},
	events: {
		change: "选择了某个按钮，并带有其值。",
	},
	demo: {
		email: "通过邮件",
		text: "通过短信",
		none: "不接收",
	},
};
