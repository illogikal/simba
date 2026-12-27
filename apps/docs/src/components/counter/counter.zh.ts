// <counter> in zh. Keys follow counter.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "计数器",
	description: "数字不是直接出现，而是一路数到它的值：适合仪表板上的指标，或一页之中唯一的主角数字。",
	props: {
		value: {
			description: "数到的目标数字。再次设置时，从当前数到的位置接着数。",
		},
		from: {
			description: "起始数字，重新数时也回到这里。",
		},
		shown: {
			description: "当前数到哪里。标签每一帧都会写入。",
		},
		duration: {
			description: "数完用多久，以毫秒计。为零则直接到位。",
		},
		decimals: {
			description: "小数点后数几位、显示几位。",
		},
		format: {
			description: "数字怎么写：普通、货币、百分比或缩写。",
		},
		currency: {
			description: "当数字是金额时的货币代码（三个字母）。",
		},
		locale: {
			placeholder: "zh-CN",
			description: "数字所用的语言。留空则用读者自己的。",
		},
		prefix: {
			description: "放在数字前面。",
		},
		suffix: {
			description: "放在数字后面。",
		},
		counting: {
			description: "计数时由计数器自己设置。",
		},
	},
	presets: {
		default: "默认",
		money: "金额",
		compact: "缩写",
		slow: "慢一点，带词",
	},
	events: {
		complete: "数到了目标值。detail 带着这个值。",
	},
};
