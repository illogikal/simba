// <stepper> in zh. Keys follow stepper.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "步进器",
	description: "一个数字配两个小按钮来增减。适合读者微调的数值——份数、座位数、缩放倍数——而不是从头输入的数值。",
	props: {
		value: {
			description: "数字本身。无论从哪里设置，都会落在步长上并限制在范围内。",
		},
		min: {
			description: "最小值。",
		},
		max: {
			description: "最大值。",
		},
		step: {
			description: "按一次或按一次方向键移动的幅度。支持小数：`0.25` 表示按四分之一递进。",
		},
		label: {
			description: "这个数字的用途，写在字段上方。",
		},
		size: {
			description: "字段及其按钮的尺寸。",
		},
		quiet: {
			description: "在悬停或获得键盘焦点之前不显示边框。",
		},
		autoWidth: {
			description: "字段宽度仅与数字等宽，而非固定宽度。",
		},
		typable: {
			description: "数字也可以输入。关闭后只能用按钮调整。",
		},
		disabled: {
			description: "数字既不能读取也不能更改。",
		},
		readOnly: {
			description: "数字可以读取但不能更改。",
		},
		validation: {
			description: "字段中的内容是有效、无效，还是尚未判定。",
		},
		helpText: {
			description: "字段下方的文字：说明应填写什么。",
		},
		errorText: {
			description: "无效时显示在字段下方的文字，取代帮助文本。",
		},
		name: {
			description: "表单提交该数字时使用的名称。",
		},
	},
	presets: {
		default: "默认",
		quiet: "安静",
		fractions: "四分之一递进",
		buttonsOnly: "仅按钮",
		invalid: "无效",
		disabled: "禁用",
	},
	events: {
		change: "数字因按下、按键或输入而改变。",
	},
	slots: {
		contextualHelp: "显示在标签之后（标签之外）的 ContextualHelp（ⓘ），这样它的按钮不会被当作字段名称的一部分读出。",
	},
};
