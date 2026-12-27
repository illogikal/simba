// <modal> in zh. Keys follow modal.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "模态框",
	description: "浮在变暗页面之上的盒子，里面放什么都行。对话框是带标题和按钮的那种盒子；这个是放自备内容的容器。",
	props: {
		open: {
			description: "盒子是不是开着。",
		},
		size: {
			description: "占窗口多大。最后两种会铺满。",
		},
		label: {
			description: "盒子叫什么，供屏幕阅读器使用。",
		},
		dismissable: {
			description: "按变暗的页面就关掉它。",
		},
		dismissOnEscape: {
			description: "Escape 关掉它。必须作答时关掉这项。",
		},
		responsive: {
			description: "在手机大小的窗口里铺满屏幕，而不是浮在中间。",
		},
	},
	presets: {
		cannotEscape: "Escape 关不掉",
		default: "默认",
		large: "大，可关闭",
		fullscreen: "铺满窗口",
	},
	slots: {
		default: "放进盒子里的东西。",
	},
	events: {
		close: "盒子已经消失——按 Escape、按变暗处，或被下令关闭。",
	},
	demo: {
		open: "打开",
		close: "关闭",
		heading: "挑一个方案",
		text: "标准版的一切，外加你要的那些。",
	},
};
