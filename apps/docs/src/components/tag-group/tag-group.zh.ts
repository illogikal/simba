// <tag-group> in zh. Keys follow tag-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "标签组",
	description:
		"多枚标签排成一行，放不下时折到下一行。整组只占一个 Tab 停位，方向键在组内各标签之间移动；若该组允许，退格键可移除一枚。",
	props: {
		invalid: {
			description: "每个标签都用 Spectrum 的无效样式，适合整个列表被表单拒绝时。作为子元素写的标签自己决定。",
		},
		tags: {
			description: "各枚标签，一行一枚，或以逗号分隔。",
		},
		label: {
			description: "这组标签是关于什么的，朗读时一并读出。",
		},
		size: {
			description: "组内所有标签的大小。",
		},
		removable: {
			description: "为每枚标签加上叉。",
		},
		selection: {
			description: "标签是否可选，以及一次可选几枚。",
		},
		selected: {
			description: "哪些标签已选中，名称与 tags 相同。",
		},
		emphasized: {
			description: "已选中的标签用强调色而非灰色。",
		},
		disabled: {
			description: "将整组置灰。",
		},
		active: {
			description: "方向键当前停在哪一枚标签上。",
		},
	},
	presets: {
		invalid: "无效",
		default: "默认",
		removable: "带叉",
		picking: "多选",
		oneAtATime: "单选",
		small: "小号",
		disabled: "已禁用",
	},
	slots: {
		default: "`<Tag>` 子元素，取代 tags 中的文字。",
	},
	events: {
		change: "选中或取消选中某枚标签时触发，附带当前所有已选中的标签。",
		remove: "按下某枚标签的叉时触发，附带剩下的标签。",
	},
};
