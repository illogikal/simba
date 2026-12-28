// <field-label> in zh. Keys follow field-label.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "字段标签",
	description:
		"为字段命名的小号文字，以及表示必填的星号。给它一个要标注的字段时渲染为 <label>，作为独立文字时渲染为 <span>，例如操作栏里的计数。",
	props: {
		label: {
			description: "文字。需要的不止是一段字符串时，可由子元素取代。",
		},
		forId: {
			description: "所标注表单控件的 id。有它就是 `<label for>`，没有就是 `<span>`。",
		},
		size: {
			description: "文字的尺寸，与所命名的字段相称。",
		},
		side: {
			description: "把标签放在字段旁边而非上方，向左或向右对齐。",
		},
		required: {
			description: "显示星号。也要把字段本身标为必填——这里只是标记。",
		},
		disabled: {
			description: "淡化标签，用于已停用的字段。",
		},
	},
	presets: {
		default: "默认",
		required: "必填",
		beside: "字段旁边",
		standing: "独立文字",
		disabled: "已停用",
	},
	slots: {
		default: "标签的内容，用以代替文字。",
		contextualHelp: "显示在标签之后（标签之外）的 ContextualHelp（ⓘ），这样它的按钮不会被当作字段名称的一部分读出。",
	},
};
