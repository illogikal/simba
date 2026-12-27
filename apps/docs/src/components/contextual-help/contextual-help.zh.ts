// <contextual-help> in zh. Keys follow contextual-help.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "上下文帮助",
	description:
		"放在字段或标题旁的小型低调按钮，点开后显示几句相关说明，也可附上指向详情的链接。适合一两句话：表单或需要填写的内容应使用单独的 Popover。",
	props: {
		icon: {
			description: "信息：关于旁边元素值得了解的内容；帮助：如何使用它。",
		},
		heading: {
			description: "卡片顶部的标题，也是屏幕阅读器读到的卡片名称。",
		},
		body: {
			description: "标题下的文字。超过一两句时用子元素替换。",
		},
		linkLabel: {
			description: "末尾链接的文字，指向完整说明所在之处。",
		},
		linkHref: {
			description: "该链接的目标。两者都有时才显示链接。",
		},
		placement: {
			description: "卡片在按钮的哪一侧打开。",
		},
		alignment: {
			description: "卡片沿该侧的对齐位置。",
		},
		label: {
			description: "屏幕阅读器读到的按钮名称。留空时按图标为“信息”或“帮助”。",
		},
		open: {
			description: "卡片是否显示。按 Esc 或点击外部会关闭。",
		},
	},
	presets: {
		default: "默认",
		open: "打开",
		withLink: "带链接",
		above: "上方",
	},
	events: {
		open: "卡片打开或关闭；打开时 detail 为 true。",
	},
	slots: {
		default: "标题下的文字，代替 body。",
	},
	demo: {
		label: "权限",
	},
};
