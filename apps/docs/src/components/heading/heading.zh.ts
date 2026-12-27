// <heading> in zh. Keys follow heading.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "标题",
	description: "页面或章节的标题,遵循 Spectrum 的字号阶梯。未指定时,大纲级别随字号而定。",
	props: {
		color: {
			description: "文字的自定义颜色，可为任意 CSS 颜色，通过 Spectrum 的 --mod-heading-font-color 钩子设置。",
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
			description: "Spectrum 标题阶梯中的字号,XXS 到 XXXL。",
		},
		weight: {
			description: "Spectrum 的粗或细字重;默认为其本身。",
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
		level: {
			description: "在页面大纲中是第几级标题,1 到 6。0 则由字号推出:XL 及以上为 1,L 为 2,M 为 3,依此类推。",
		},
	},
	presets: {
		default: "默认",
		large: "大",
		heavy: "粗",
		light: "细",
		serif: "衬线",
		emphasized: "强调",
	},
	slots: {
		default: "标题的文字。",
	},
};
