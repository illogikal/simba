// <infield-button> in zh. Keys follow infield-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "字段内按钮",
	description: "贴在字段末端的按钮：打开列表的尖角、加减数值的上下两半、显示密码的眼睛。",
	props: {
		icon: {
			description: "画哪个工作流图标。",
		},
		label: {
			description: "它做什么，给看不见图标的人。",
		},
		position: {
			description: "贴在字段的哪一边：那一边保持方角。上和下是加减数值的两半；独立时四角都是圆的。",
		},
		size: {
			description: "按钮大小，与所在字段相称。",
		},
		quiet: {
			description: "去掉底色和接缝，只在字段上留下图标。",
		},
		controls: {
			description: "所属字段的 id，供屏幕阅读器使用。",
			placeholder: "它所在输入框的 id",
		},
		disabled: {
			description: "已停用：指针、键盘和按下都不起作用。",
		},
	},
	presets: {
		standalone: "独立",
		onTheLeft: "在左侧",
		default: "默认",
		stepperUp: "加减的一半",
		quiet: "安静",
		large: "大",
		disabled: "已停用",
	},
	events: {
		click: "按钮被按下。",
	},
};
