// <skeleton> in zh. Keys follow skeleton.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "骨架屏",
	description: "在内容加载时占据其位置的灰色形状，让页面保持结构，内容到达时不会跳动。",
	props: {
		variant: {
			description: "形状代表的内容：文本行、表格行或并排的卡片。",
		},
		count: {
			description: "行或卡片的数量。",
		},
		label: {
			description: "正在加载的内容，由屏幕阅读器朗读一次。形状本身不会被朗读。",
		},
		animated: {
			description: "形状会闪动。对在系统中要求减少动画的用户保持静止。",
		},
	},
	presets: {
		default: "默认",
		table: "表格行",
		cards: "卡片",
		still: "静止",
	},
};
