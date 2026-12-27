// <scroll-menu> in zh. Keys follow scroll-menu.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "滚动目录",
	description: "长长的正文旁边放一份章节目录，并标出正在读的那一节。",
	props: {
		sections: {
			description: "各节：键就是它所指页面部分的 id，标签是它在目录里的名字。",
		},
		current: {
			description: "哪一节被标出，用键来指。留空就标第一节。",
		},
		side: {
			description: "目录放在正文的哪一侧。窗口窄时，无论如何都会移到上面。",
		},
		menuWidth: {
			description: "目录这一列有多宽。",
		},
		label: {
			description: "这份目录是做什么的，给单独遇到它的人。",
		},
		offset: {
			description: "离正文顶端多远起，一节才算是正在读的那一节。页面自己有页头时，大致取页头的高度。",
		},
	},
	presets: {
		default: "默认",
		end: "目录放另一侧",
		wide: "更宽的目录",
	},
	slots: {
		default: "正文，分成若干节，各节的 id 与键对应。",
	},
	events: {
		change: "正在读的那一节变了。详情里带着它的键。",
		select: "在目录里选了一节。",
	},
	demo: {
		section1: "引言",
		section2: "你同意的内容",
		section3: "我们如何处理你的数据",
		section4: "如何联系我们",
	},
};
