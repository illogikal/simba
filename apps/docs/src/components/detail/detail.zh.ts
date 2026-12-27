// <detail> in zh. Keys follow detail.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "细节",
	description: "Spectrum 的小号大写字:分组上方的标签,或某事发生的时间。",
	props: {
		color: {
			description: "文字的自定义颜色，可为任意 CSS 颜色，通过 Spectrum 的 --mod-detail-font-color 钩子设置。",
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
			description: "Spectrum 细节阶梯中的字号,S 到 XL。",
		},
		light: {
			description: "Spectrum 为细节准备的较细字重。",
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
		light: "细",
		serif: "衬线",
	},
	slots: {
		default: "细节的文字。",
	},
};
