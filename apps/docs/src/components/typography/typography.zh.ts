// <typography> in zh. Keys follow typography.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "排版",
	description:
		"由标题、段落、细节和代码组成的块，之间使用 Spectrum 的间距。这里的设置同时作用于四个标签，每个只取自己支持的部分，代码中会分别写出每个标签。",
	props: {
		lang: {
			description:
				"其中文字的语言。Spectrum 对中文、日文和韩文使用 CJK 字体和字号,对阿拉伯文和希伯来文使用各自的字体。留空则跟随页面。该字段会提示本文档所用的语言；也可以输入任意语言代码。",
		},
		parts: {
			description: "显示四个中的哪些：细节、标题、正文和代码可分别打开或关闭，开始时四个都打开。",
		},
		text: {
			description: "每个标签显示的文字。留空则各自显示自己的文字。",
		},
		size: {
			description: "四个标签共用的大小。没有该大小的标签取最接近的一个。",
		},
		color: {
			description: "四个标签文字的颜色，通过各标签的 font-color 钩子设置。",
		},
		serif: {
			description: "Spectrum 的衬线体，Code 除外。",
		},
		emphasized: {
			description: "强调：拉丁文字为斜体。",
		},
		strong: {
			description: "加粗：更重的字重。",
		},
		light: {
			description: "标题和细节的细字重。正文和代码没有。",
		},
		inline: {
			description: "每个都放在周围文字的行内。",
		},
		pre: {
			description: "代码显示为保留换行的块。",
		},
		noMargin: {
			description: "去掉块中它们之间的间距。",
		},
	},
	presets: {
		default: "默认",
		large: "特大",
		serif: "衬线",
		colored: "强调色，加粗",
		inline: "行内，无间距",
		japanese: "日语",
	},
	slots: {
		default: "标题、正文、细节和代码。",
	},
	demo: {
		detail: "账户",
		heading: "账单与发票",
		body: "你的套餐在每月第一天续订。你可以随时更改或停止。",
		code: "plan.renew()  # 每月第一天",
	},
};
