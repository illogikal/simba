// <action-group> in zh. Keys follow action-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "操作组",
	description:
		"一行——或一列——归属在一起的操作按钮，也就是工具栏。按钮是它的子元素，各自保有自己的状态；组负责排列、为整体命名，并让方向键在按钮之间移动。",
	props: {
		emphasized: {
			description: "组内每个按钮都以强调色显示其选中状态，就像每个按钮都设置了 `emphasized`。",
		},
		static: {
			description:
				"组内每个按钮都使用 Spectrum 的静态白色或黑色，适用于照片或彩色横幅上的工具栏。自带 `static` 的按钮保留自己的设置。",
		},
		iconOnly: {
			description: "每个按钮只显示图标；其标签仍作为无障碍名称。",
		},
		disabled: {
			description: "一次禁用组内所有按钮。",
		},
		label: {
			description: "组的无障碍名称。只有图标的工具栏若没有它，就无法说明自己是什么。",
		},
		size: {
			description: "组内间距的尺寸。请给按钮相同的尺寸。",
		},
		role: {
			description: "工具栏是一组作用于某物的控件，并响应方向键；组只是一个容器。",
		},
		vertical: {
			description: "把按钮排成一列而非一行。",
		},
		compact: {
			description: "把按钮连成一个共用轮廓，之间没有空隙。",
		},
		quiet: {
			description: "在指针悬停之前去掉按钮的背景。",
		},
		justified: {
			description: "拉伸按钮以填满整行。",
		},
		showLabels: {
			description:
				"在图标之外同时显示按钮文字。这是本演示的开关，并非组的属性——实际由每个按钮用 `hideLabel` 自行决定。",
		},
		tooltips: {
			description: "仅图标的按钮在悬停和聚焦时以工具提示显示其标签。页面自行设置工具提示时请关闭。",
		},
		overflow: {
			description: "行太窄放不下按钮时，从末尾开始把按钮收进“更多”菜单，而不是换行。开启时演示宽度限制为 200px。",
		},
		moreLabel: {
			description: "“更多”菜单的名称。留空则使用 simba 自带的词（页面语言）。",
		},
	},
	presets: {
		default: "默认",
		compact: "紧凑",
		quiet: "低调",
		vertical: "纵向",
		justified: "两端对齐",
		withText: "带文字",
		withTextCompact: "带文字，紧凑",
		overflow: "收进“更多”",
	},
	demo: {
		bold: "加粗",
		italic: "斜体",
		underline: "下划线",
	},
	slots: {
		default: "组中的按钮，每个都带 `item`。",
	},
};
