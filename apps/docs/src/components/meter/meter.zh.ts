// <meter> in zh. Keys follow meter.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "计量条",
	description: "一根显示某样东西还剩多少、用掉多少的条——存储、配额、电量——颜色说明这个状况要不要紧。",
	props: {
		ownColor: {
			description: "填充部分用页面自定的颜色，代替变体的颜色。若颜色本身有含义，请改用变体。",
		},
		label: {
			description: "在量什么。没有它就是一根看不懂的条。",
		},
		value: {
			description: "条填到哪里，在最小和最大之间。",
		},
		min: {
			description: "条为空时的数值。",
		},
		max: {
			description: "条填满时的数值。",
		},
		variant: {
			description: "这个数意味着什么：没什么特别、还很充裕、快不够了，或者已经用完。",
		},
		size: {
			description: "条有多粗。",
		},
		showValue: {
			description: "在标签行末画出进度。",
		},
		valueLabel: {
			description: "当百分比不是这个数的含义时，值的说法。",
		},
		sideLabel: {
			description: "把标签放在条旁边而不是上面。",
		},
		fullWidth: {
			description: "把条拉到给定的宽度，而不是用 Spectrum 的固定宽度。",
		},
		staticWhite: {
			description: "不论主题都用白色，用于图片或有色面板。",
		},
	},
	presets: {
		ownColor: "自定颜色",
		default: "默认",
		gettingTight: "快不够了",
		full: "已用完",
		plenty: "很充裕",
		small: "小，标签在旁",
		acrossTheRow: "占满整行",
	},
	slots: {
		default: "不用 `label` 传入时的标签文字。",
	},
};
