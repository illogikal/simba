// <in-line-alert> in zh. Keys follow in-line-alert.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "行内提示",
	description: "画在页面之中、就在相关内容旁边的一个方框，不像对话框那样盖在页面上，也不像浮条那样待在角落。",
	props: {
		ownColor: {
			description: "边框和图标用页面自定的颜色，代替变体的颜色。",
		},
		footerButtons: {
			description: "在文字下面放两个自备按钮，取代收起按钮。",
		},
		header: {
			description: "上面那行加粗的字。",
		},
		content: {
			description: "要说的话。",
		},
		variant: {
			description: "说的是哪一类事：消息、办成了、要留意，还是出了问题。",
		},
		live: {
			description: "如何告知屏幕阅读器。页面一开始就有的提示保持 none。",
		},
		dismissible: {
			description: "在文字下面画一个把提示收起来的按钮。",
		},
		dismissLabel: {
			description: "那个按钮叫什么。",
		},
		dismissed: {
			description: "提示已被收起，不再画出任何东西。",
		},
	},
	presets: {
		ownColor: "自定颜色",
		buttonsOfYourOwn: "自备按钮",
		default: "默认",
		positive: "办成了",
		negative: "出了问题",
		notice: "值得留意",
		dismissible: "可收起",
	},
	demo: {
		later: "以后再说",
		plans: "查看方案",
	},
	slots: {
		default: "不用 `content` 传入时要说的话。",
		header: "不用 `header` 传入时上面那一行。",
		footer: "文字下面自备的按钮，取代收起按钮。",
	},
	events: {
		dismiss: "提示已被它的按钮收起。",
	},
};
