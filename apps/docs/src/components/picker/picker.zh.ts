// <picker> in zh. Keys follow picker.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "选择器",
	description:
		"显示已选内容并打开其余选项列表的按钮：使用 Spectrum 行与图形的 select。可绘制为字段或选择器按钮，支持单选与多选。",
	props: {
		options: {
			description: "可选的行：每行一个或以逗号分隔；值与文字不同时写作 `value=Label`，以 `!` 结尾表示该行不可选。",
		},
		value: {
			description: "单选时已选行的值。",
		},
		values: {
			description: "多选时已选各行的值，以逗号分隔。`value` 保持不变，因此页面可在两种形式之间切换而不丢失任何一方。",
		},
		multiple: {
			description: "可同时选择多行，期间列表保持展开。",
		},
		selectedWord: {
			description: "选中多于一行时跟在数量后的词：“已选 3 项”“3 道菜”。只选一行时显示该行自己的文字。",
		},
		allSelector: {
			description: "位于其余各行之上、表示全部的一行，相当于筛选器的“不筛选”。选中它会清除其他选择。",
		},
		allSelectorText: {
			description: "该行显示的文字；在没有其他选择时按钮也显示它。",
		},
		label: {
			description: "选择器的名称，显示在按钮上方或旁边。",
		},
		placeholder: {
			description: "既无选择也无“全部”行时按钮显示的文字。",
		},
		size: {
			description: "按钮及其行的尺寸。",
		},
		asButton: {
			description: "绘制为 Spectrum 的选择器按钮并在其下方展开列表，而不是作为独立字段：适用于工具栏或他人字段的末端。",
		},
		buttonRounded: {
			description: "按钮形式四角全圆，不与任何元素相连。",
		},
		direction: {
			description: "按钮形式与字段的哪一条边相连。",
		},
		iconOnly: {
			description: "按钮形式完全不显示文字，只保留图形。",
		},
		icon: {
			description: "按钮中的图形。留空为所有选择器都有的尖角箭头；其他值视为工作流图标名称。",
		},
		fullWidth: {
			description: "与外层容器同宽。",
		},
		sideLabel: {
			description: "标签放在按钮旁边而非上方。",
		},
		quiet: {
			description: "悬停前不绘制边框和背景。",
		},
		loading: {
			description: "行正在加载：以加载指示器替代箭头，在加载完成前列表不会展开。",
		},
		open: {
			description: "列表是否展开。",
		},
		disabled: {
			description: "无法打开或选择。",
		},
		readOnly: {
			description: "显示已选内容且不会打开。",
		},
		validation: {
			description: "页面判定该答案正确或错误。绘制 Spectrum 图形并告知屏幕阅读器。",
		},
		helpText: {
			description: "字段下方的文字：说明期望的内容。",
		},
		errorText: {
			description: "无效时显示在字段下方的文字，替代帮助文字。",
		},
	},
	presets: {
		default: "默认",
		picked: "已选择",
		multiple: "同时多选",
		allSelector: "含“全部”行",
		asButton: "作为选择器按钮",
		iconOnly: "仅图形",
		loading: "正在加载行",
		quiet: "安静",
		invalid: "无效",
	},
	events: {
		change: "选择了某一行，并带有该值、所有已选值，以及按钮当前显示的文字。",
		open: "列表打开或关闭。",
	},
	slots: {
		contextualHelp: "显示在标签之后（标签之外）的 ContextualHelp（ⓘ），这样它的按钮不会被当作字段名称的一部分读出。",
	},
};
