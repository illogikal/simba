// <text-field> in zh. Keys follow text-field.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "文本框",
	description: "一行输入，名称在上方或旁边，说明在下方。它会标明所接受的内容类型，手机键盘和浏览器自动填充都依此而定。",
	props: {
		clearable: {
			description: "在字段末尾画出清空内容的叉号。",
		},
		clearLabel: {
			description: '该叉号的名称，供看不见它的读者使用。留空时为 "Clear the writing"。',
		},
		label: {
			description: "该字段的名称，朗读时一并读出。",
		},
		ariaLabel: {
			description: "字段不显示标签时的名称：只供朗读，不会显示。没有它，屏幕阅读器只会读出“文本字段”。",
		},
		placeholder: {
			description: "空白时显示的灰色文字。开始输入后便消失，之后仍需提示的内容应写在名称或说明里。",
		},
		value: {
			description: "字段中的内容。",
		},
		type: {
			description: "接受何种内容。",
		},
		size: {
			description: "字段大小。",
		},
		quiet: {
			description: "画成一条下划线，而非方框。",
		},
		sideLabel: {
			description: "将名称放在字段旁边，而非上方。",
		},
		fullWidth: {
			description: "占满可用宽度。",
		},
		validation: {
			description: "内容是否已校验，以及结果如何。",
		},
		helpText: {
			description: "字段下方说明期望输入什么的文字。",
		},
		errorText: {
			description: "内容有误时显示在字段下方的文字，取代说明。",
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
		autoComplete: {
			description: "浏览器可在此自动填入的内容。",
		},
		pattern: {
			description: "表单据以校验输入的模式。",
		},
	},
	presets: {
		default: "默认",
		help: "带计数与说明",
		invalid: "校验不通过",
		valid: "校验通过",
		quiet: "简洁",
		sideLabel: "名称在旁",
		readOnly: "只读",
		disabled: "已禁用",
	},
	events: {
		input: "每次按键时，附带字段当前的内容。",
		change: "输入结束时，附带字段的内容。",
	},
	slots: {
		contextualHelp: "显示在标签之后（标签之外）的 ContextualHelp（ⓘ），这样它的按钮不会被当作字段名称的一部分读出。",
	},
};
