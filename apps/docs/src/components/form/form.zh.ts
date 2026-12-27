// <form> in zh. Keys follow form.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "表单",
	description:
		"带标签的字段（标签在上方，或在旁边单独一列）以及提交按钮。每个字段与其标签一起放在 FormItem 中。它是真正的表单：按 Enter 提交，浏览器会检查必填字段，submit 带有各字段的值。",
	props: {
		labelPosition: {
			description: "标签在字段上方，或在旁边单独一列。",
		},
		labelAlignment: {
			description: "旁边的标签在其列中的对齐方式。",
		},
		disabled: {
			description: "一次停用其中所有字段。",
		},
		name: {
			description: "表单名称，供页面脚本使用。",
		},
		action: {
			description: "浏览器提交的目标。留空则留在页面中：submit 带有值，由页面发送。",
		},
		method: {
			description: "有 action 时浏览器的提交方式。",
		},
		noValidate: {
			description: "跳过浏览器自带的检查，适用于自行检查的页面。",
		},
		label: {
			description: "屏幕阅读器读到的表单名称，使其成为地标。",
		},
	},
	presets: {
		default: "标签在上方",
		side: "标签在旁边",
		sideEnd: "标签在旁边，末端对齐",
		disabled: "已停用",
	},
	events: {
		submit: "已提交；detail 中有按字段名排列的 values 和表单元素。",
		reset: "所有字段已恢复初始状态。",
	},
	slots: {
		default: "各个 FormItem，每个包含标签和字段。",
	},
	demo: {
		name: "姓名",
		email: "电子邮件",
		updates: "给我发送更新",
		reset: "清空",
		send: "发送",
	},
};
