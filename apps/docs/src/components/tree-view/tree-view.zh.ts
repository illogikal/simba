// <tree-view> in zh. Keys follow tree-view.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "树视图",
	description:
		"文件夹及其内容，每项一行，原地展开和收起：文件浏览器的侧栏、图层面板、目录。只有一个 Tab 停靠点；方向键在行间移动，右键和左键展开和收起。",
	props: {
		items: {
			description:
				"各行，每行有 label，可选 value、icon、thumbnail、disabled 和 children。标为 heading 的顶层行是分区标题。",
		},
		size: {
			description: "行的大小。",
		},
		variant: {
			description: "行占满宽度、作为独立的块，或在标签前带缩略图。",
		},
		quiet: {
			description: "行在悬停或选中前没有背景。",
		},
		selection: {
			description: "不可选、一次一行或多行。",
		},
		selected: {
			description: "已选行的键。",
		},
		expanded: {
			description: "已展开文件夹的键。",
		},
		label: {
			description: "屏幕阅读器读到的树名称。",
		},
	},
	presets: {
		default: "默认",
		quiet: "低调",
		detached: "分离",
		thumbnail: "缩略图",
		multiple: "多选",
		small: "小",
		large: "大",
	},
	events: {
		select: "选中了一行；detail 中有其键及当前所有已选键。",
		toggle: "文件夹展开或收起；detail 中有其键和 open。",
	},
	demo: {
		projects: "项目",
		archive: "归档",
		music: "音乐",
	},
};
