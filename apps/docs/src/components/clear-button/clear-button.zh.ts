// <clear-button> in zh. Keys follow clear-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "清除按钮",
	description: "那个小圆叉：清空输入框、摘掉标签，或把图片从上传里撤下来。",
	props: {
		label: {
			description: "它清除的是什么。按钮只有一个叉没有文字，没有这项就什么也说明不了。",
		},
		size: {
			description: "按钮和叉的大小。",
		},
		treatment: {
			description: "页面上用标准，彩色或图片上用背景之上，深色表面上用固定白。",
		},
		quiet: {
			description: "指针移上去之前不画圆形背景。",
		},
		disabled: {
			description: "按钮按不动。",
		},
	},
	presets: {
		default: "默认",
		quiet: "安静",
		overBackground: "在背景之上",
		disabled: "禁用",
	},
};
