// <side-nav> in zh. Keys follow side-nav.en.ts; tools/docs-registry.ts assembles them.
export default {
	demo: {
		overview: "概览",
		reports: "报表",
		settings: "设置",
		recent: "最近",
		all: "全部",
		daily: "每日",
		weekly: "每周",
	},
	name: "侧边导航",
	description: "应用侧边的页面列表。各行写成子元素：或是指向某个页面的链接，或是一组行上方的标题。",
	props: {
		multiLevel: {
			description: "行可以包含自己的子行，缩进显示在其下方。",
		},
		hasIcon: {
			description: "每一行都为图标留出位置，无论是否有图标，文字都能对齐。",
		},
		label: {
			description: "整个列表的用途，会作为其名称读出。",
		},
		value: {
			description: "读者当前所在的是哪一行，按各行的值或链接匹配。",
		},
		disabled: {
			description: "任何行都无法按下。",
		},
	},
	presets: {
		default: "默认",
		icons: "带图标",
		multiLevel: "分组与标题",
		disabled: "禁用",
	},
	slots: {
		default: "各行：每个 SideNavItem 带标签以及链接或值，或者是内含若干行的标题。",
	},
	events: {
		select: "某一行被按下，并带有它的值、文字和链接。",
	},
};
