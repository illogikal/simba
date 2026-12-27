// <tag> in zh. Keys follow tag.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "标签",
	description:
		"一件已选中或已应用的事物，画成一枚小片，前面可加一个标记，末尾可加一个叉来移除。带叉的标签是可以撤销的选择，不带叉的只是名签。",
	props: {
		label: {
			description: "标签的文字。",
		},
		size: {
			description: "标签大小。",
		},
		icon: {
			description: "文字前的工作流图标。",
		},
		avatar: {
			description: "标签代表某人时，文字前的头像。头像与符号只取其一。",
		},
		removable: {
			description: "在末尾加一个叉。叉只负责通知该移除，本身不删除任何东西。",
		},
		selected: {
			description: "画成已选中。",
		},
		emphasized: {
			description: "已选中的标签用强调色而非灰色。",
		},
		invalid: {
			description: "这一枚有问题——太多、不允许、未找到。",
		},
		disabled: {
			description: "置灰，按下无反应。",
		},
		value: {
			description: "当显示的文字并非事物本身时，它所代表的内容。remove 事件会带出它。",
		},
		listRole: {
			description: "这枚标签在其所在列表中的角色。独立的标签没有角色：列表之外的 'listitem' 是检查工具会识破的谎言。",
		},
		color: {
			description: "这个标签用 Badge 里的哪种颜色。`none` 就是平常的灰色。",
		},
		soft: {
			description: "同一种颜色但收着用：衬在文字后面，而不是铺在下面。",
		},
		ownColor: {
			description: "页面自己的颜色，任何 CSS 颜色都行。它压过 `color`，也压过样式表里的 `--mod-tag-color`。",
		},
	},
	presets: {
		default: "默认",
		removable: "带叉",
		icon: "带图标",
		avatar: "带头像",
		selected: "已选中",
		invalid: "有问题",
		disabled: "已禁用",
	},
	slots: {
		default: "标签的文字，当它不是纯文本时。",
	},
	events: {
		remove: "按下叉时触发，附带该标签代表的内容。",
	},
};
