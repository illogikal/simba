// <tabs> in zh. Keys follow tabs.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "标签页",
	description: "一条写着同一样东西各个面板名字的横条，其中一个是打开的，下面有一道线。",
	props: {
		selected: {
			description: "哪个标签是打开的，用它的键来指。留空就打开第一个能打开的。",
		},
		orientation: {
			description: "这条横条朝哪个方向走，线又落在哪一侧。溢出会把标签页收进一个选择器，适合窄的地方。",
		},
		size: {
			description: "条上名字的大小。",
		},
		quiet: {
			description: "没有底色也没有分隔线，用于放在本来就有边框的东西里。",
		},
		compact: {
			description: "更紧凑，用于面板或工具栏里的一条。",
		},
		emphasized: {
			description: "线和打开的标签用强调色，用于页面的主导航。",
		},
		label: {
			description: "这条横条是做什么的，给单独遇到它的人。",
		},
		followFocus: {
			description: "用方向键移到哪个标签就打开哪个。关掉时移动只是移动，面板打开起来有代价时应当如此。",
		},
	},
	presets: {
		overflow: "溢出",
		default: "默认",
		emphasized: "强调",
		quiet: "安静",
		vertical: "放在一侧",
		compact: "紧凑",
	},
	slots: {
		default: "这些标签。",
	},
	events: {
		change: "换了一个标签打开。详情里带着它的键。",
	},
	demo: {
		overview: "概览",
		usage: "用量",
		billing: "账单",
	},
};
