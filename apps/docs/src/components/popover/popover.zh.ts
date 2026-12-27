// <popover> in zh. Keys follow popover.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "浮出层",
	description: "附着在某个元素上、浮于页面其他内容之上的卡片。库中的菜单、列表和日历都是它，只是内容不同。",
	props: {
		open: {
			description: "浮出层是否显示。",
		},
		placement: {
			description: "挂在锚点的哪一侧。该侧放不下时会翻到对侧。",
		},
		alignment: {
			description: "在另一个轴上与锚点的哪条边对齐。",
		},
		tip: {
			description: "绘制 Spectrum 指向锚点的小三角。",
		},
		card: {
			description: "在内容周围绘制卡片。内容自带卡片时关闭，此时浮出层只负责定位。",
		},
		gap: {
			description: "锚点与浮出层之间的间距（像素）。",
		},
		matchWidth: {
			description: "与锚点同宽，就像字段下方的列表。",
		},
		minWidth: {
			description: "不窄于锚点，就像按钮下方的菜单。",
		},
		dismissable: {
			description: "按 Escape 或点击外部会关闭它。页面自行关闭的浮出层可关掉此项。",
		},
		label: {
			description: "当它是独立内容而非某个字段的列表时，屏幕阅读器读出的名称。",
		},
	},
	presets: {
		default: "默认",
		withTip: "带小三角",
		beside: "在锚点旁边",
		above: "在锚点上方",
	},
	slots: {
		default: "浮出层里的内容。",
	},
	events: {
		open: "浮出层打开或关闭，无论通过哪种方式。",
		dismiss: "用户将其关闭：Escape、点击外部或 Tab。",
	},
	demo: {
		open: "显示浮出层",
		text: "浮出层可以放置页面想要显示在某物旁边的任何内容：几句话、一个表单、一个列表。",
	},
};
