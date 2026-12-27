// <accordion> in zh. Keys follow accordion.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "手风琴",
	description:
		"一摞可折叠的区块：每一块都是一个可按下的标题，以及它藏起来的内容。区块是它的子元素，各自记着自己是否展开。",
	props: {
		size: {
			description: "标题的尺寸，以及它所占的空间。",
		},
		density: {
			description: "每个标题占多少空间。regular 是 Spectrum 原本的值。",
		},
		single: {
			description: "打开一个就关掉其它，适合一次只读一段的清单。",
		},
		disabled: {
			description: "让所有区块停用。单个区块也可以单独停用。",
		},
	},
	presets: {
		default: "默认",
		single: "一次一个",
		compact: "紧凑",
		spacious: "宽松",
		disabled: "已停用",
	},
	demo: {
		shippingLabel: "配送",
		shipping: "三天送达；在收银台说一声，也可以次日达。",
		returnsLabel: "退货",
		returns: "三十天内无需理由，只要连同原包装一起寄回。",
		warrantyLabel: "保修",
		warranty: "自发货之日起两年，含零件与工时。",
	},
	slots: {
		default: "各区块，作为 `<AccordionItem>` 子元素。",
	},
};
