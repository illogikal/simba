// <miller-columns> in zh. Keys follow miller-columns.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "米勒列",
	description: "横着走的树：每一列列出前一列选中那行所包含的东西，于是从头到此的整条路都留在屏幕上。",
	props: {
		items: {
			description: "这棵树：行下面还有行。",
		},
		path: {
			description: "每一列选中的是哪一行，从左往右。随着走动写入。",
		},
		selected: {
			description: "可选择时已勾选的行。勾选文件夹会勾选其中的全部内容；只有当其中全部被勾选时，文件夹自身才会被勾选。",
		},
		label: {
			description: "整个控件叫什么，供屏幕阅读器使用。",
		},
		selectable: {
			description: "每行一个勾，用来选若干项而不是走到某一项。",
		},
		columnWidth: {
			description: "每列多宽。",
		},
		height: {
			description: "列有多高。",
		},
	},
	presets: {
		default: "默认",
		selectable: "带勾选",
		narrowColumns: "窄列",
		tall: "高",
	},
	events: {
		choose: "选中了一行，带着它的列、值和路径。",
		select: "某行被勾上或取消勾选。",
	},
	demo: {
		projects: "项目",
		twentySix: "2026",
		twentyFive: "2025",
		music: "音乐",
	},
};
