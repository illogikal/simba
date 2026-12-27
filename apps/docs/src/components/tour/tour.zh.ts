// <tour> in zh. Keys follow tour.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "导览",
	description: "带着走一遍页面：一张卡片依次停在各处，说明每处是做什么的。",
	props: {
		steps: {
			description: "各站：用 CSS 选择器写它指向哪里，再写它在那里说什么。没有指向的站会显示在窗口中间。",
		},
		index: {
			description: "正显示第几站，从 0 数起。",
		},
		open: {
			description: "导览正在进行。",
		},
		overlay: {
			description: "把页面其余部分调暗，并在所指之物周围留出一个洞。",
		},
		spotlightPadding: {
			description: "这个洞比目标向外多出多少，单位像素。",
		},
		dismissOnEscape: {
			description: "按 Escape 结束导览。",
		},
		backLabel: {
			description: "退回一站那个按钮叫什么。",
		},
		nextLabel: {
			description: "前进一站那个按钮叫什么。",
		},
		doneLabel: {
			description: "到最后一站时，那个按钮显示什么。",
		},
		skipLabel: {
			description: "提前离开那个按钮叫什么。",
		},
		skippable: {
			description: "是否画出提前离开的按钮。",
		},
	},
	presets: {
		default: "默认",
		noOverlay: "不调暗",
		wideSpotlight: "洞更大",
		noSkip: "不能跳过",
	},
	slots: {
		default: "当这一站自己没带文字时，卡片上说的话。",
	},
	events: {
		start: "导览开始了。",
		step: "导览换到了另一站。详情里带着是哪一站、指向什么。",
		end: "导览结束或被中途离开。",
	},
	demo: {
		start: "带我看看",
		filtersTitle: "筛选",
		filters: "把长长的一列缩到你要找的那些。",
		saveTitle: "保存",
		save: "把一次你还会再用的搜索留下来。",
		shareTitle: "分享",
		share: "把你正在看的东西发给别人。",
	},
};
