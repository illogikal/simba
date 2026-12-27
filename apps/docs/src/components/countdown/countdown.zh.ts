// <countdown> in zh. Keys follow countdown.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "倒计时",
	description: "距某个时刻还有多久，一个单位一个单位地数：发布还有几天、开场还有几分，或者某事已经过去多久。",
	props: {
		to: {
			placeholder: "2027-01-01T00:00:00Z",
			description: "数到的那个时刻（日期和时间）。",
		},
		units: {
			placeholder: "days,hours,minutes,seconds",
			description: "显示哪些单位，用逗号分隔。比最大单位更高的部分会并入最大单位。",
		},
		now: {
			description: "时钟。标签每次跳动都把当前时间写在这里。",
		},
		interval: {
			description: "多久跳一次，以毫秒计。",
		},
		countUp: {
			description: "过了那个时刻后，继续数已经过去多久。",
		},
		agoWord: {
			description: "时刻过去后写在数字后面的词（“3 天前”）。",
		},
		pad: {
			description: "每个数字都补足两位。",
		},
		labels: {
			description: "在每个数字下面显示单位。",
		},
		locale: {
			placeholder: "zh-CN",
			description: "单位名称所用的语言。留空则用读者自己的。",
		},
		running: {
			description: "时钟在走。关掉它数字就停住。",
		},
	},
	presets: {
		default: "默认",
		short: "时、分、秒",
		long: "年和月",
		bare: "只有数字",
	},
	events: {
		finish: "时刻到了。detail 带着所数的那个时刻。",
	},
};
