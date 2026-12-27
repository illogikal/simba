// <toolbar> in zh. Keys follow toolbar.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "工具栏",
	description:
		"键盘视为一个停留点的一排控件：Tab 进入上次使用的控件，方向键在控件间移动，Tab 离开。文本框保留自己的方向键。",
	props: {
		size: {
			description: "其中控件的统一尺寸：没有自定尺寸的控件都采用它。Auto 则保持原样。",
		},
		overflow: {
			description: "放不下的按钮放进末尾的“更多”菜单，而不是换行。只有按钮会移动，选择器和搜索框保持原位。",
		},
		moreLabel: {
			description: "“更多”菜单按钮的名称。",
		},
		label: {
			description: "控件的用途，作为工具栏名称朗读；页面有多个工具栏时必需。",
		},
		wrap: {
			description: "放不下的控件换行，而不是被截断。",
		},
		gap: {
			description: "控件间距：Spectrum 间距编号或 CSS 值。",
		},
		plainTabbing: {
			description: "关闭方向键移动，每个控件都是独立的 Tab 停留点。",
		},
		shortcuts: {
			description:
				"工具栏在页面上时，从页面任何位置按下其控件的按键：mod+s=Save，每行一个或用逗号分隔。右边是控件的 data-action、id 或标签；mod 在 Mac 上是 ⌘，其他系统是 Ctrl。在文本框中输入时不会触发。",
		},
	},
	presets: {
		small: "小号控件",
		overflow: "“更多”菜单",
		default: "方向键",
		plainTabbing: "每个控件一个 Tab",
		shortcuts: "键盘快捷键",
	},
	slots: {
		default: "按顺序排列的控件。",
	},
	demo: {
		bold: "加粗",
		italic: "斜体",
		underline: "下划线",
		style: "样式",
		body: "正文",
		heading: "标题",
		find: "查找",
		text: "示例文本",
		sample: "按上面的加粗、斜体或下划线，看看这些文字如何变化。",
	},
};
