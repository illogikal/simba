// <picker-button> in zh. Keys follow picker-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "选择器按钮",
	description: "字段末端的小按钮，用于打开该字段的可选内容：组合框的列表、日期选择器的日历、选择器的菜单。",
	props: {
		size: {
			description: "按钮尺寸，与相连的字段一致。",
		},
		position: {
			description: "与字段的哪一条边相连。独立表示按钮单独存在，四角全圆。",
		},
		icon: {
			description: "按钮中的图形：chevron 或 calendar 由组件自行绘制，其他值视为要加载的工作流图标名称。",
		},
		label: {
			description: "图形旁的文字，适用于本身就是选择器、而非字段末端的按钮。",
		},
		quiet: {
			description: "悬停前不绘制边框和背景。",
		},
		rounded: {
			description: "四角全圆，适用于不与任何字段相连的按钮。",
		},
		open: {
			description: "所打开的内容是否展开。绘制按下状态。",
		},
		invalid: {
			description: "所属字段存在问题。",
		},
		disabled: {
			description: "无法按下。",
		},
		focusable: {
			description: "按钮接受键盘焦点。在字段内应关闭，由字段接受焦点，方向键打开列表。",
		},
	},
	presets: {
		default: "默认",
		calendar: "日历图形",
		withLabel: "带文字",
		quietOpen: "安静、展开",
	},
	events: {
		click: "按钮被按下。",
	},
};
