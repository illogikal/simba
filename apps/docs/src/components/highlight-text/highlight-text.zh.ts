// <highlight-text> in zh. Keys follow highlight-text.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "高亮文字",
	description: "一支荧光笔：文字后面衬一条色带。颜色只是装饰，不会被读出来。",
	props: {
		label: {
			description: "要标出的文字。",
		},
		color: {
			description: "荧光笔用哪种 Spectrum 颜色。",
		},
		ownColor: {
			description: "任意 CSS 颜色，优先于上面的选择。",
		},
		treatment: {
			description: "横过文字的色带、整行填满，或者下面一道粗线。",
		},
		weight: {
			description: "色带有多高，按整行的比例算，1 就是整行。",
		},
	},
	presets: {
		default: "默认",
		underline: "下划线",
		full: "整行",
		thin: "细带",
		aColorOfYourOwn: "自定颜色",
	},
	demo: {
		fromTheSlot: "来自插槽",
		fromTheStore: "来自 store",
	},
	slots: {
		default: "不用 `label` 传入时的文字。",
	},
};
