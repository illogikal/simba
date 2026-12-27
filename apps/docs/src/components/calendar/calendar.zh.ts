// <calendar> in zh. Keys follow calendar.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "日历",
	description: "一个月的日子供挑选：一天、连着的一段，或是分散的几天。",
	props: {
		value: {
			description: "选中的那天，或一段的近端，写作 YYYY-MM-DD。",
		},
		end: {
			description: "一段的远端。",
		},
		range: {
			description: "选连着的一段：第一次按下开始，第二次按下结束。",
		},
		multiple: {
			description: "选分散的几天；再按已选中的一天就把它取消。",
		},
		month: {
			description: "正在显示哪个月。留空则跟着选中的日子，否则跟着今天。",
		},
		values: {
			description: "可以多选时，已经选中的所有日子。",
		},
		disabledDays: {
			description: "在上下限之内却仍不能选的日子——已经排满的，或是歇业的那几天。",
		},
		cursor: {
			description: "键盘在格子里停在哪一天。",
		},
		hovered: {
			description: "一段还在等远端时，指针停在哪一天。",
		},
		pickingEnd: {
			description: "下一次按下是定远端，还是重新开始一段。",
		},
		today: {
			description: "把哪一天画成今天。留空就读时钟。",
		},
		min: {
			description: "能选的最早一天。",
		},
		max: {
			description: "能选的最晚一天。",
		},
		locale: {
			description: "月份和星期用什么语言写，以及一周从哪天开始。留空就用读者自己的。",
		},
		size: {
			description: "格子和其中文字的大小。",
		},
		label: {
			description: "这个日历是做什么的，给单独遇到这片格子的人。",
		},
		years: {
			description: "第二对箭头，一次走一年。",
		},
		buttons: {
			description: "格子下面那排按钮。",
		},
		todayLabel: {
			description: "回到今天那个按钮叫什么。",
		},
		clearLabel: {
			description: "取消所选那个按钮叫什么。",
		},
		selectionLabel: {
			description: "回到所选日期那个按钮叫什么。",
		},
		disabled: {
			description: "这份日历是用来看的，不是用来答的。",
		},
		readOnly: {
			description: "显示的日子不能改，但日历不会变淡。",
		},
	},
	presets: {
		default: "默认",
		range: "连着的一段",
		multiple: "分散的几天",
		bounded: "有上下限",
		withButtons: "带按钮",
		disabled: "停用",
	},
	events: {
		change: "选了一天，或取消了所选。详情里带着这一天、远端，以及选中的所有日子。",
		month: "换了一个月显示。",
	},
};
