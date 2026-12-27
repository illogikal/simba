// <rating> in zh. Keys follow rating.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "评分",
	description:
		"一排星星，其中部分填充。它是滑块而非一组按钮，因此屏幕阅读器读作“5 分中的 3 分”，方向键的行为也与别处一致。",
	props: {
		value: {
			description: "已填充的星数。",
		},
		max: {
			description: "星星的总数。",
		},
		label: {
			description: "评价的对象。没有标签的评分只是一排无从理解的星星。",
		},
		emphasized: {
			description: "评分较为重要时 Spectrum 使用的强调星形。",
		},
		readOnly: {
			description: "可见、可读出，但不可更改。与禁用不同，它仍在 Tab 顺序中。",
		},
		disabled: {
			description: "无法评分。",
		},
		name: {
			description: "表单提交该值时使用的名称。",
		},
	},
	presets: {
		default: "默认",
		emphasized: "强调",
		readOnly: "只读",
		outOfTen: "十分制",
		disabled: "禁用",
	},
	events: {
		change: "评分发生变化，并带有新的值。",
	},
};
