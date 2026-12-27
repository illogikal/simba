// <card> in zh. Keys follow card.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "卡片",
	description: "页面上的一样东西——一个文件、一个项目、一个人——配上它的图、名字和一两句说明。",
	props: {
		title: {
			description: "卡片的名字，第一行字。",
		},
		subtitle: {
			description: "名字下面的第二行：类型、大小、日期。",
		},
		description: {
			description: "关于卡片所代表之物的一两句话。",
		},
		coverPhoto: {
			description: "顶部横过去的图；卡片横放时改放在旁边。",
		},
		footer: {
			description: "正文下方的小字。卡片横放时 Spectrum 不画它。",
		},
		quiet: {
			description: "无边框，适合在本身已是一个面的页面上排列卡片。",
		},
		orientation: {
			description: "竖着放，图在字上方；或横着放，图在字旁边。",
		},
		selectable: {
			description: "卡片可被选中：它响应点击和回车，并说明自己是什么。",
		},
		selected: {
			description: "卡片已被选中。",
		},
		dropTarget: {
			description: "有东西正被拖到卡片上。",
		},
	},
	presets: {
		default: "默认",
		quiet: "安静",
		horizontal: "横放",
		selectable: "已选中",
	},
	slots: {
		preview: "用来代替封面图的图。",
		actions: "标题旁的按钮。",
		default: "其余内容，放在正文下方。",
	},
};
