// <tooltip> in zh. Keys follow tooltip.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "工具提示",
	description:
		"指针停在控件上或控件获得键盘焦点时，在其旁边出现的简短标签。它说明控件的名称或用途：需要细读或要点按的内容应放在 Popover 中。",
	props: {
		color: {
			description: "自定义背景，可为任意 CSS 颜色，取代变体的背景（标记保留）。文字会自动变为黑色或白色，以便阅读。",
		},
		label: {
			description: "显示的文字。保持简短：一个名称或一行。",
		},
		variant: {
			description:
				"Badge 拥有的所有颜色：中性和强调；在文字前带标记的信息、成功、提示和错误；从灰色到洋红的十四种命名颜色；或透明，只有文字叠在后面的内容上。",
		},
		placement: {
			description: "出现在控件的哪一侧。开始和结束随阅读方向而定。",
		},
		alignment: {
			description: "沿该侧的对齐位置。",
		},
		tip: {
			description: "指向控件的小三角。",
		},
		delay: {
			description: "指针停留多久后出现，单位为毫秒。键盘焦点会立即打开。",
		},
		disabled: {
			description: "从不出现。",
		},
		open: {
			description: "是否正在显示。为导览或截图保持显示时设置。",
		},
		shortcut: {
			description: "按下触发器的按键，显示在标签之后。带快捷键的工具栏会为它绑定的控件自动填写。",
		},
	},
	presets: {
		notice: "提示",
		purple: "紫色",
		yellow: "黄色",
		accent: "强调",
		clear: "透明",
		custom: "自定义颜色",
		default: "默认",
		open: "打开",
		below: "下方",
		beside: "旁边",
		info: "信息",
		positive: "成功",
		negative: "错误",
		shortcut: "带快捷键",
	},
	slots: {
		default: "它所说明的控件：其第一个子元素，通过 aria-describedby 关联。",
	},
	demo: {
		button: "复制链接",
	},
};
