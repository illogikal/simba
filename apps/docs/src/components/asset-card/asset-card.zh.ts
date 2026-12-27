// <asset-card> in zh. Keys follow asset-card.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "素材卡片",
	description:
		"图库里的一件东西：它的图、它的名字，以及值得一提的内容。可被选中的卡片是一个控件——它只报告被选中，含义交给应用决定。",
	props: {
		title: {
			description: "这件东西的名字。",
		},
		detail: {
			description: "名字旁的小字：文件类型、大小、日期。",
		},
		content: {
			description: "标题下的一两行。子元素会取代它。",
		},
		kind: {
			description: "没有图片时它代表什么：文件或文件夹。",
		},
		src: {
			description: "图片。",
		},
		selection: {
			description: "如何显示选中：角上的标记、按选中顺序的编号，或仅加一层色调并把图画小一些。",
		},
		selected: {
			description: "这张卡片是否被选中。",
		},
		order: {
			description: "在选中顺序中的位置，用于编号方式。0 表示不编号。",
		},
		dropTarget: {
			description: "有东西正被拖到卡片上。",
		},
	},
	presets: {
		default: "默认",
		checkbox: "已选，带标记",
		ordered: "已选，带编号",
		highlight: "已选，高亮",
		folder: "文件夹",
	},
	slots: {
		default: "关于这件东西的说明，用以代替文字。",
	},
	events: {
		select: "卡片被选中或取消选中。detail 是新的状态。",
	},
};
