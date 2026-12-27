// <color-field-group> in zh. Keys follow color-field-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "颜色字段组",
	description: "按行排列的颜色列表，每行一个字段，可以添加、删除和重新排序。其值与色板组所用的逗号分隔列表相同。",
	props: {
		colors: {
			description: "颜色列表，每行一个或以逗号分隔。",
		},
		label: {
			description: "整组上方的文字。",
		},
		addLabel: {
			description: "末尾按钮上的文字。",
		},
		helpText: {
			description: "下方的说明文字。",
		},
		size: {
			description: "各行的大小。",
		},
		compact: {
			description: "只有色块和文字的行，适合长列表。",
		},
		colorSpace: {
			description: "各行使用的色彩空间。",
		},
		format: {
			description: "每种颜色的写回方式。",
		},
		alpha: {
			description: "允许颜色半透明。",
		},
		spacePicker: {
			description: "允许在每个选取器中更改色彩空间。",
		},
		variables: {
			description: "允许某行使用 CSS 变量，而非自有颜色。",
		},
		maxColors: {
			description: "最多可有多少行。0 表示不限。",
		},
		disabled: {
			description: "停用整组。",
		},
		readOnly: {
			description: "显示颜色但不允许更改。",
		},
		dragging: {
			description: "正在拖动的行。由程序算出，而非设置。",
		},
		dropAt: {
			description: "该行将落到的位置。由程序算出，而非设置。",
		},
	},
	events: {
		change: "某个颜色发生变化、增删了一行，或顺序改变了。",
	},
	presets: {
		default: "默认",
		compact: "紧凑",
		empty: "空",
		max: "设上限",
		variables: "取自主题",
		helpText: "带说明文字",
		readOnly: "只读",
		disabled: "已停用",
	},
};
