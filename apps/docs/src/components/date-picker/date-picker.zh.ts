// <date-picker> in zh. Keys follow date-picker.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "日期选择器",
	description: "下面带日历的输入框，可选一天或一段。日期进出都是纯粹的日子，不带时间，也不带时区。",
	props: {
		withTime: {
			description: "除了日期还要选时间，时间字段在日历下方，字段里同时显示两者。",
		},
		time: {
			description: "时间，24 小时制的 HH:MM，按读者自己的习惯显示。",
		},
		endTime: {
			description: "范围末端的时间，格式为 HH:MM。",
		},
		required: {
			description: "必须选一个日期。标签上会出现 Spectrum 的星号，字段会被读作必填。",
		},
		value: {
			placeholder: "2027-03-10",
			description: "选中的那一天。",
		},
		end: {
			placeholder: "2027-03-17",
			description: "选一段时间时的另一头。",
		},
		range: {
			description: "选两天而不是一天。",
		},
		month: {
			description: "日历正在显示哪个月。",
		},
		cursor: {
			description: "方向键停在哪一天。",
		},
		today: {
			description: "今天是哪一天。标签挂载时写入。",
		},
		min: {
			placeholder: "2027-01-01",
			description: "可选的最早一天。",
		},
		max: {
			placeholder: "2027-12-31",
			description: "可选的最晚一天。",
		},
		locale: {
			placeholder: "zh-CN",
			description: "月份、星期和输入框所用的语言。留空则用读者自己的。",
		},
		label: {
			placeholder: "开始",
			description: "这个框是做什么的。",
		},
		placeholder: {
			placeholder: "选一天",
			description: "空框里显示的文字。",
		},
		size: {
			description: "框的大小。",
		},
		quiet: {
			description: "去掉边框，只留下面一条线。",
		},
		disabled: {
			description: "不能使用，键盘也会跳过。",
		},
		readOnly: {
			description: "日期可以读，但不能改。",
		},
		open: {
			description: "日历是打开的。",
		},
		validation: {
			description: "字段里的内容是否已检查过，以及结果如何。",
		},
		fullWidth: {
			description: "占满所在的一列，而不是只用自身宽度。",
		},
		pickingEnd: {
			description: "下一次选的日子是这一段的末尾，还是开头。",
		},
		hovered: {
			description: "区间另一端尚未确定时指针所在的那一天，用来预览按下去会选中的范围。",
		},
		disabledDays: {
			description: "在上下限之内却仍不能选的日子——已经排满的那几天。",
		},
		multiple: {
			description: "不是给输入框用的：选分散的几天是日历的事。",
		},
		values: {
			description: "选中的所有日子，只有可多选的日历会用到。",
		},
		helpText: {
			description: "下方的说明文字，补充标签说不完的内容。",
		},
		errorText: {
			description: "值不合法时改为显示的文字。",
		},
	},
	presets: {
		dateTime: "日期和时间",
		required: "必填",
		default: "默认",
		range: "一段时间",
		bounded: "限定在一个月内",
		german: "德语",
		quiet: "安静",
		invalid: "已检查，有错",
	},
	events: {
		change:
			"选中了一天。detail 带着这一天，若是一段则还带另一头。带时间时，detail 里也有时间，时间字段改动时同样会触发。",
		open: "日历打开或收起。",
	},
	slots: {
		contextualHelp: "显示在标签之后（标签之外）的 ContextualHelp（ⓘ），这样它的按钮不会被当作字段名称的一部分读出。",
	},
};
