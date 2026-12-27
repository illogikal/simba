// <loading> in zh. Keys follow loading.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "加载中",
	description: "把等待画出来：进度圈，或者自备的图标在转，放在等待发生的地方。行内、面板中央、面板之上，或整页之上。",
	props: {
		active: {
			description: "正在等待某件事。绑定它，指示就随之出现和消失。",
		},
		placement: {
			description: "指示放在哪里，以及后面的内容是否变暗。",
		},
		size: {
			description: "指示的大小。",
		},
		label: {
			description: "在等什么。即使不画出文字也会读出来。",
		},
		showLabel: {
			description: "除了读出来，也把文字画在指示下方。",
		},
		icon: {
			description: "用一个工作流图标旋转，代替进度圈。",
		},
		delay: {
			description: "多久之后才画出东西，单位毫秒。比这更快结束的等待什么都不显示。",
		},
		value: {
			description: "已经走到哪里，0 到 100。时长未知就留空。",
		},
		current: {
			description: "用周围文字的颜色来画，用于图片或有色面板。",
		},
		spinner: {
			description:
				"用动画加载图标代替进度圆（ring-resize、3-dots-bounce 等）：来自 svg-spinners 和 SVG Loaders 的 58 个。它自己会动，在要求减少动效时静止不动。",
		},
	},
	presets: {
		partWayThrough: "进行到一半",
		unknownLength: "时长未知的等待",
		default: "默认",
		inAPanel: "在面板里",
		overAPanel: "在面板之上",
		anIcon: "自备图标",
		delayed: "延迟之后",
		aSpinner: "动画加载图标",
	},
	demo: {
		panel: "这个面板的内容",
	},
};
