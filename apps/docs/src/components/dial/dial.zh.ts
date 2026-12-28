// <dial> in zh. Keys follow dial.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "旋钮",
	description: "转过四分之三圈的旋钮，适合页面上地方不多的值：音量、混合比例、速度。",
	props: {
		value: {
			description: "旋钮转到哪里。",
		},
		min: {
			description: "低端的值。",
		},
		max: {
			description: "高端的值。",
		},
		step: {
			description: "一步走多远。为零则连续转动。",
		},
		label: {
			placeholder: "音量",
			description: "这个旋钮管什么。",
		},
		showValue: {
			description: "在标签旁边显示数值。",
		},
		size: {
			description: "旋钮大小。",
		},
		disabled: {
			description: "转不动，键盘也会跳过。",
		},
		validation: {
			description: "字段里的内容是否已检查过，以及结果如何。",
		},
		helpText: {
			description: "下方的说明文字，补充标签说不完的内容。",
		},
		errorText: {
			description: "值不合法时改为显示的文字。",
		},
		hideLabel: {
			description: "标签为屏幕阅读器命名旋钮，但不显示，例如播放器的音量。",
		},
		unit: {
			description: "写在数字后面，显示并朗读：% 让音量读作 80% 而不是 80。",
		},
	},
	presets: {
		default: "默认",
		withValue: "带数值",
		steps: "以五为步长",
		small: "小",
		disabled: "禁用",
		invalid: "已检查，有错",
	},
	events: {
		input: "正在转动。detail 带着值、比例和两端。",
		change: "松手了。detail 与 input 相同。",
	},
};
