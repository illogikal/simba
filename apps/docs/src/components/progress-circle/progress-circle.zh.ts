// <progress-circle> in zh. Keys follow progress-circle.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "进度圆环",
	description: "显示某项内容正在加载,或操作已进行到什么程度。当持续时间未知时为不确定状态;当有值(0–100)时则显示该值。",
	props: {
		staticWhite: {
			description: "无论主题如何都为白色，适用于图片或彩色面板上的圆环。",
		},
		ownColor: {
			description: "圆环已完成部分用页面自定的颜色。",
		},
		size: {
			description: "圆环的大小。",
		},
		color: {
			description: "颜色:Spectrum 的灰底蓝色,或 `current` 使用周围的文字颜色(图片上、彩色背景上、按钮内)。",
		},
		indeterminate: {
			description: "旋转而不显示具体数值。只要未设置 `value`,也会是这种状态。",
		},
		value: {
			description: "0 到 100 的进度。当持续时间未知时请省略此项(或设置 `indeterminate`)。",
		},
		label: {
			description: "进度条的无障碍名称。",
		},
	},
	presets: {
		ownColor: "自定颜色",
		default: "默认",
		loadingIndeterminate: "加载中(不确定)",
		almostDone: "即将完成",
		overAnImage: "图片之上",
	},
};
