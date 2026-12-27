// <progress-bar> in zh. Keys follow progress-bar.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "进度条",
	description: "任务完成到什么程度。没有值时显示滑动条，适用于长度尚不明确的任务。",
	props: {
		ownColor: {
			description: "进度条用页面自定的颜色，代替默认的蓝色。",
		},
		value: {
			description: "任务在 min 与 max 之间的进度。省略时进度条滑动而非填充。",
		},
		min: {
			description: "轨道的起始数值。",
		},
		max: {
			description: "轨道的结束数值。",
		},
		label: {
			description: "这是什么任务。没有标签的进度条无法理解。",
		},
		size: {
			description: "轨道高度与文字尺寸。",
		},
		indeterminate: {
			description: "即便给了值也显示滑动条。",
		},
		showValue: {
			description: "在标签行末尾绘制进度。",
		},
		valueLabel: {
			description: "当百分比无法表达数值含义时，用于表示数值的文字。",
		},
		sideLabel: {
			description: "标签放在进度条旁边而非上方。",
		},
		staticWhite: {
			description: "无论主题如何都为白色，适用于图片或彩色面板上的进度条。",
		},
	},
	presets: {
		ownColor: "自定颜色",
		default: "默认",
		indeterminate: "暂无数值",
		sideLabel: "标签在旁",
		ownWords: "自定义文字",
		large: "大",
	},
	slots: {
		default: "用于标签的文字，替代 `label` 属性。",
	},
};
