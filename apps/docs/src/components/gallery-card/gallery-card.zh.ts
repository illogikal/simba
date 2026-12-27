// <gallery-card> in zh. Keys follow gallery-card.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "画廊卡片",
	description: "主要由图构成的卡片，适合整墙排开：照片、模板、封面。",
	props: {
		title: {
			description: "图下方的卡片名字。",
		},
		subtitle: {
			description: "名字下面的第二行。",
		},
		description: {
			description: "关于图里有什么的一两句话。",
		},
		coverPhoto: {
			description: "构成卡片主体的那张图。",
		},
		ratio: {
			description: "图的高相对于宽的比例，写成 CSS 比值。",
		},
		selection: {
			description: "如何显示选中：角上的对勾、顺序编号、整体着色，或都不显示。",
		},
		selected: {
			description: "卡片已被选中。",
		},
		order: {
			description: "在有序选择里这张卡片排第几。为 0 时只显示空圈。",
		},
	},
	presets: {
		default: "默认",
		wide: "宽",
		ordered: "带编号",
		checkbox: "选中并打勾",
	},
	slots: {
		preview: "用来代替封面图的图。",
		actions: "标题旁的按钮。",
		default: "其余内容，放在正文下方。",
	},
};
