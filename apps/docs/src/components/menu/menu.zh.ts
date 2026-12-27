// <menu> in zh. Keys follow menu.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "菜单",
	description:
		"从按钮、选择器或字段里展开的一列行：要做的事，或者可选的项。只是这一列本身，打开和定位属于容纳它的东西。",
	props: {
		label: {
			description: "整个菜单叫什么，供屏幕阅读器使用。",
		},
		size: {
			description: "行和文字的大小。",
		},
		role: {
			description: "菜单是做什么的：要做的事、可选的项，或者其中的一组。",
		},
		selection: {
			description: "同时能选中几行。none 是动作菜单，什么都不会留在选中状态。",
		},
		roving: {
			description: "方向键在行间移动焦点。焦点在别处时关掉它。",
		},
	},
	presets: {
		default: "默认",
		settings: "可勾选的设置",
		options: "可选的项",
		large: "大",
	},
	slots: {
		default: "那些行：MenuItem、MenuSection 和 MenuDivider。",
	},
	events: {
		select: "选中了一行，带着它的值和文字。",
	},
	demo: {
		rename: "重命名",
		duplicate: "复制一份",
		export: "导出",
		exportKinds: "PNG、JPG 或 PDF",
		delete: "删除",
	},
};
