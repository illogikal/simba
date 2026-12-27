// <asset-list> in zh. Keys follow asset-list.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "素材列表",
	description:
		"一份清单：文件、文件夹、声音、图片，各自带着名字和类型。它是一棵树——文件夹那一行容纳它下面的行。行就是它的子元素。",
	props: {
		label: {
			description: "这是一份关于什么的清单。没有名称的树，屏幕阅读器无从提示。",
		},
		selectable: {
			description: "为每一行加上勾选框，用于需要选取的清单。",
		},
	},
	presets: {
		default: "默认",
		selectable: "可选取",
	},
	demo: {
		report: "报告.pdf",
		photos: "照片",
		picture: "boat.jpg",
		track: "主题.wav",
	},
	slots: {
		default: "各行，作为 `<AssetListItem>` 子元素。文件夹的行又以其子元素为内容。",
	},
};
