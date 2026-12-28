// <combo-box> in zh. Keys follow combo-box.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "组合框",
	description: "下面带一张列表的输入框：选项很多时，敲几个字母比一路滚动更快。",
	props: {
		name: {
			description: "表单字段名，使普通表单提交能带上该值。",
		},
		autoComplete: {
			description: "自动填充标记，使浏览器能填入已保存的值。",
		},
		sideLabel: {
			description: "标签放在字段旁边而非上方。",
		},
		options: {
			placeholder: "gb=英国, fr=法国, de=德国!",
			description: "每一行用逗号分隔，或一行一个。行可以自带值，末尾加 ! 表示不可选。",
		},
		value: {
			description: "已经选中的值。",
		},
		text: {
			description: "框里的文字；在真正选中之前，它还不是选择结果。",
		},
		label: {
			placeholder: "国家",
			description: "这个框是做什么的。",
		},
		placeholder: {
			placeholder: "输入以搜索",
			description: "空框里显示的文字。",
		},
		filter: {
			description: "边打字边怎样收窄列表。",
		},
		size: {
			description: "框的大小。",
		},
		quiet: {
			description: "去掉边框，只留下面一条线。",
		},
		loading: {
			description: "表示选项还在路上。",
		},
		disabled: {
			description: "不能使用，键盘也会跳过。",
		},
		readOnly: {
			description: "可以读、可以复制，但不能改。",
		},
		open: {
			description: "列表是打开的。",
		},
		active: {
			description: "方向键停在哪一行。",
		},
		validation: {
			description: "字段里的内容是否已检查过，以及结果如何。",
		},
		fullWidth: {
			description: "占满所在的一列，而不是只用自身宽度。",
		},
		multiple: {
			description: "可以多选。勾选时列表保持打开，字段里显示已选了几项。",
		},
		values: {
			placeholder: "fr,jp",
			description: "已选中的全部内容，用逗号分隔的值。",
		},
		selectedWord: {
			description: "选中多项时跟在数字后面的词（“3 项已选”）。",
		},
		helpText: {
			description: "下方的说明文字，补充标签说不完的内容。",
		},
		errorText: {
			description: "值不合法时改为显示的文字。",
		},
		optionIcon: {
			description:
				"每行标签前的图标：图标名称，其中 {value} 代表该行的值。值本身就是图标名称时只写 {value}；按代码列出的国家用 flags:{value}。字段内也会显示所选行的图标。",
		},
		icon: {
			description: "图标名称，画在字段内文字之前，就像搜索框里的放大镜：一眼看出字段里是什么。不会被读出。",
		},
	},
	presets: {
		sideLabel: "标签在旁边",
		default: "默认",
		starts: "按开头匹配",
		quiet: "安静",
		loading: "加载中",
		invalid: "填错了",
		valid: "已检查，没问题",
		multiple: "一次选多个",
		withIcon: "内含图标",
		rowIcons: "每行都有旗帜",
	},
	events: {
		input: "框里输入了内容。detail 带着文字。",
		change: "选中了一行。detail 带着值、名称和文字。",
		open: "列表打开或收起。",
	},
	slots: {
		contextualHelp: "显示在标签之后（标签之外）的 ContextualHelp（ⓘ），这样它的按钮不会被当作字段名称的一部分读出。",
	},
};
