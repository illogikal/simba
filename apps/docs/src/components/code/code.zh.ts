// <code> in zh. Keys follow code.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "代码",
	description: "用 Spectrum 代码字体显示的名称、值或一行代码。",
	props: {
		color: {
			description: "文字的自定义颜色，可为任意 CSS 颜色，通过 Spectrum 的 --mod-code-font-color 钩子设置。",
		},
		inline: {
			description: "放在周围文字的行内，而不是单独成块。",
		},
		noMargin: {
			description: "去掉 Spectrum 在 Typography 块中为其上下留出的间距。",
		},
		pre: {
			description: "保留换行和空格的代码块，放在 <pre> 中。",
		},
		text: {
			description: "标签没有子元素时显示的文字。",
		},
		size: {
			description: "Spectrum 代码阶梯中的字号,XS 到 XL。",
		},
		strong: {
			description: "更粗,即 Spectrum 的 strong 变体。",
		},
		emphasized: {
			description: "强调:拉丁文字为斜体,中文、日文和韩文为更粗的字重。",
		},
	},
	presets: {
		block: "代码块",
		default: "默认",
		large: "大",
		strong: "加粗",
	},
	slots: {
		default: "代码。",
	},
};
