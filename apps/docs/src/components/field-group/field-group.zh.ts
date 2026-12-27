// <field-group> in zh. Keys follow field-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "字段组",
	description: "一起回答同一个问题的那几个字段，上面有名字，下面是说明期待什么、或哪里出了错的字。",
	props: {
		label: {
			description: "整组是做什么用的。",
		},
		size: {
			description: "标签和下方文字的大小。",
		},
		horizontal: {
			description: "字段并排，而不是上下堆叠。",
		},
		sideLabel: {
			description: "名字放在字段旁边，而不是上面。",
		},
		helpText: {
			description: "组下面的字，说明对它的期待。",
		},
		errorText: {
			description: "组有错时显示的字，取代帮助说明。",
		},
		validation: {
			description: "组里的内容是否检查过，以及结果如何。",
		},
		required: {
			description: "标明这一组必须回答。",
		},
		disabled: {
			description: "整组都停用。",
		},
	},
	presets: {
		default: "默认",
		horizontal: "并排",
		sideLabel: "名字放在字段旁",
		invalid: "已检查，有错",
		required: "必填",
	},
	slots: {
		default: "组里的字段。",
	},
	demo: {
		email: "用邮件",
		text: "用短信",
	},
};
