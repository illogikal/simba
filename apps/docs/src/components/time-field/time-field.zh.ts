// <time-field> in zh. Keys follow time-field.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "时间字段",
	description:
		"输入或选择一天中的时间。它接受人们常用的写法——14:30、2pm、9h30——按读者自己的习惯显示,并以 24 小时制的 HH:MM 发送。",
	props: {
		value: {
			description: "表单发送的时间:24 小时制的 HH:MM,或为空。",
		},
		text: {
			description: "输入过程中字段里的内容。由组件写入。",
		},
		label: {
			description: "字段上方的文字。",
		},
		placeholder: {
			description: "字段为空时显示。",
		},
		locale: {
			description: "书写时间所用的语言。留空则用读者自己的语言。",
		},
		min: {
			description: "最早的时间,格式为 HH:MM。列表从这里开始,更早的时间无效。",
		},
		max: {
			description: "最晚的时间,格式为 HH:MM。若早于 min,范围会跨过午夜。",
		},
		step: {
			description: "列表中时间之间的分钟数,也是方向键移动时间的幅度。",
		},
		size: {
			description: "字段及其控件的大小。",
		},
		quiet: {
			description: "在使用前去掉字段的边框。",
		},
		sideLabel: {
			description: "标签放在字段旁边而非上方。",
		},
		fullWidth: {
			description: "字段填满其容器。",
		},
		clearable: {
			description: "字段末端的叉号,用来清空字段。",
		},
		validation: {
			description: "有效、无效或都不是。不是时间的文字,或 min 与 max 之外的时间,无论此项如何都无效。",
		},
		helpText: {
			description: "字段下方的一行文字。",
		},
		errorText: {
			description: "字段无效时替代帮助文字。",
		},
		required: {
			description: "缺少它表单就不会发送。",
		},
		readOnly: {
			description: "会显示和朗读,但不能更改。",
		},
		disabled: {
			description: "字段不可用。",
		},
		name: {
			description: "表单以 HH:MM 发送时间时使用的名称。",
		},
		open: {
			description: "列表是否已打开。",
		},
	},
	presets: {
		default: "默认",
		officeHours: "办公时间,每 15 分钟",
		german: "德语",
		open: "打开",
		sideLabel: "标签在旁边",
		invalid: "无效",
		disabled: "禁用",
	},
	events: {
		change: "确定了一个时间:选中、用方向键到达,或输入后离开。detail 带有值和文字。",
		input: "正在输入时间。",
		open: "列表打开或关闭了。",
	},
};
