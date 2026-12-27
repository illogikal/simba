// <opacity-checkerboard> in zh. Keys follow opacity-checkerboard.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "透明棋盘格",
	description: "Spectrum 放在透明内容后面的灰色方格,用来区分透明与白色。",
	props: {
		position: {
			description: "方格的起始位置,CSS 背景位置。相邻的两个棋盘格使用相同值时会对齐。留空为左上。",
		},
		size: {
			description: "单个方格的边长,CSS 长度。留空为 Spectrum 的默认值。",
		},
	},
	presets: {
		default: "默认",
		small: "小方格",
		shifted: "偏移",
	},
	slots: {
		default: "叠在图案上的内容。",
	},
	demo: {
		leaf: "一片抠出的叶子",
	},
};
