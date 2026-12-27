// <status-light> in zh. Keys follow status-light.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "状态灯",
	description: "一个彩色圆点加旁边的文字，用于表示构建、服务、文档等的状态。文字才是状态，颜色只是重复它。",
	props: {
		ownColor: {
			description: "圆点用页面自定的颜色，代替变体的颜色。状态仍由文字表达。",
		},
		label: {
			description: "以文字表示的状态。没有它，无法分辨红绿的人将一无所知。",
		},
		variant: {
			description: "颜色与含义。前六种按含义理解，其余只是用于区分类别的颜色。",
		},
		size: {
			description: "圆点及其文字的尺寸。",
		},
		disabled: {
			description: "所描述的对象当前未在运行。",
		},
		live: {
			description: "状态变化时朗读出来。仅作为页面一部分的状态灯可关闭此项。",
		},
	},
	presets: {
		ownColor: "自定颜色",
		default: "默认",
		positive: "正面",
		notice: "提示",
		negative: "负面",
		color: "内置颜色之一",
		disabled: "禁用",
	},
	slots: {
		default: "用于显示的文字，替代 `label` 属性。",
	},
};
