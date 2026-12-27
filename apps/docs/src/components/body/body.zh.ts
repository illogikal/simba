// <body> in zh. Keys follow body.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "正文",
	description: "Spectrum 字号阶梯中的正文:段落、说明、消息。",
	props: {
		color: {
			description: "文字的自定义颜色，可为任意 CSS 颜色，通过 Spectrum 的 --mod-body-font-color 钩子设置。",
		},
		inline: {
			description: "放在周围文字的行内，而不是单独成块。",
		},
		noMargin: {
			description: "去掉 Spectrum 在 Typography 块中为其上下留出的间距。",
		},
		text: {
			description: "标签没有子元素时显示的文字。",
		},
		size: {
			description: "Spectrum 正文阶梯中的字号,XS 到 XXXL。",
		},
		serif: {
			description: "用 Spectrum 的衬线体而非无衬线体排版。",
		},
		strong: {
			description: "更粗,即 Spectrum 的 strong 变体。",
		},
		emphasized: {
			description: "强调:拉丁文字为斜体,中文、日文和韩文为更粗的字重。",
		},
	},
	presets: {
		default: "默认",
		large: "大",
		serif: "衬线",
		strong: "加粗",
		emphasized: "强调",
	},
	slots: {
		default: "段落的文字。",
	},
};
