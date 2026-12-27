// <asset> in zh. Keys follow asset.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "素材",
	description:
		"打开之前它长什么样：一张它的图片，或者在没有图片时画出的文件或文件夹。它会填满给它的框，所以尺寸由框决定。",
	props: {
		kind: {
			description: "素材代表什么。图片直接显示；文件与文件夹用图形画出。",
		},
		src: {
			description: "图片内容。没有可显示的内容时退回文件图形。",
		},
		label: {
			description: "图片画的是什么。名称旁边的文件或文件夹属于装饰，除非在此说明，否则不朗读。",
		},
	},
	presets: {
		image: "图片",
		file: "文件",
		folder: "文件夹",
		empty: "没有内容的图片",
	},
};
