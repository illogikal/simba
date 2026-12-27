// <action-menu> in zh. Keys follow action-menu.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "操作菜单",
	description: "一个按钮，按下后打开一份简短的操作列表。各行是它的子元素；选中一行会说明选了哪一项，并关闭菜单。",
	props: {
		placement: {
			description: "菜单在按钮的哪一侧打开。空间不够时会换到另一侧。",
		},
		tip: {
			description: "给菜单加一个指回按钮的小三角。",
		},
		size: {
			description: "按钮与各行的大小。",
		},
		label: {
			description: "按钮的用途。它只有图标没有文字，没有这项就什么也说明不了。",
		},
		icon: {
			description: "按钮上的图标。操作菜单几乎都用三个点。",
		},
		alignment: {
			description: "菜单与按钮的哪一边对齐。",
		},
		quiet: {
			description: "在指针移上去之前不画按钮的背景。",
		},
		disabled: {
			description: "按钮按不动，菜单也打不开。",
		},
		open: {
			description: "菜单是否显示。以其他方式关闭也会回到这里。",
		},
	},
	presets: {
		default: "默认",
		open: "打开",
		quiet: "安静",
		disabled: "禁用",
		tip: "带尖角",
	},
	demo: {
		rename: "重命名",
		duplicate: "复制",
		sortName: "按名称排序",
		sortDate: "按日期排序",
		rulers: "显示标尺",
		delete: "删除",
	},
	slots: {
		default: "各行，写作 `<ActionMenuItem>` 子元素。",
	},
};
