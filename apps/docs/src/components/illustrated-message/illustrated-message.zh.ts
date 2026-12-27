// <illustrated-message> in zh. Keys follow illustrated-message.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "插图信息",
	description: "一幅画、一句说明发生了什么、一句说明该怎么办。用于空列表、没有结果的搜索，或并不存在的页面。",
	props: {
		heading: {
			description: "说明发生了什么的那一行。",
		},
		description: {
			description: "说明该怎么办的那一行。",
		},
		illustration: {
			description: "显示哪幅画。选 none 可在插图插槽里放自己的画。",
		},
		cta: {
			description: "在文字下面给按钮留出位置。",
		},
	},
	presets: {
		default: "默认",
		noResults: "没有找到",
		error: "已不在",
		wordsOnly: "只有文字",
	},
	slots: {
		default: "不用 `description` 传入时，说明该怎么办的那一行。",
		illustration: "自己的画，取代内置的那几幅。",
		heading: "不用 `heading` 传入时，说明发生了什么的那一行。",
		cta: "文字下面的按钮。需要 `cta`。",
	},
};
