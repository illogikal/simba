// <cycle-button> in zh. Keys follow cycle-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "循环按钮",
	description: "每按一次就在一小串状态之间前进一步：播放与暂停、网格与列表、开与关。",
	props: {
		states: {
			placeholder: "play,pause",
			description: "依次经过的状态，用逗号分隔。",
		},
		icons: {
			placeholder: "Play,Pause",
			description: "每个状态的图标，顺序相同。",
		},
		labels: {
			placeholder: "Play,Pause",
			description: "每个状态怎么称呼。不填就用状态本身的名字。",
		},
		index: {
			description: "现在处在哪个状态。",
		},
		size: {
			description: "按钮大小。",
		},
		quiet: {
			description: "在悬停之前不显示背景。默认开启。",
		},
		emphasized: {
			description: "用强调色而不是灰色来画。",
		},
		hideLabel: {
			description: "只显示图标，名字留给屏幕阅读器。",
		},
		disabled: {
			description: "按不动，键盘也会跳过。",
		},
		indeterminate: {
			description: "两种状态之外：所切换的东西只有一半打开时显示的横线，再按一次就定下来。",
		},
		variant: {
			description: "着色把状态当作一种判断：第一个绿、最后一个红、半开时黄。安静按钮把颜色放在图标和文字上。",
		},
	},
	presets: {
		default: "默认",
		play: "播放与暂停",
		views: "三种视图",
		emphasized: "强调",
		colored: "按状态着色",
		coloredQuiet: "着色、安静、带标签",
		mixed: "半开",
	},
	events: {
		change: "按钮前进了一步。detail 带着新状态、序号和名字。",
	},
};
