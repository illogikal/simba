// <checkbox> in zh. Keys follow checkbox.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "复选框",
	description: "一个取勾选、未勾选或两者之间的方框。旁边的文字也是控件的一部分：点文字也能勾上。",
	props: {
		label: {
			description: "方框旁边的文字。",
		},
		hideLabel: {
			description: "标签只朗读、不显示，适用于从所在位置即可看出含义的复选框，例如表格列头上的那一个。",
		},
		size: {
			description: "方框及其文字的大小。",
		},
		checked: {
			description: "方框已勾选。",
		},
		indeterminate: {
			description: "既非勾选也非未勾选：下属只勾了一部分时，父级方框显示的横线。",
		},
		emphasized: {
			description: "当这个选择分量较重时使用的强调色对勾。",
		},
		readOnly: {
			description: "看得到、读得出，但改不了。与禁用不同，它仍留在 Tab 顺序里。",
		},
		disabled: {
			description: "方框勾不动，键盘也会跳过。",
		},
		name: {
			description: "表单提交时用的名称。",
		},
		value: {
			description: "勾选时表单提交的值。",
		},
		validation: {
			description: "字段里的内容是否已检查过，以及结果如何。",
		},
		fullWidth: {
			description: "占满所在的一列，而不是只用自身宽度。",
		},
		helpText: {
			description: "下方的说明文字，补充标签说不完的内容。",
		},
		errorText: {
			description: "值不合法时改为显示的文字。",
		},
	},
	presets: {
		default: "默认",
		checked: "已勾选",
		indeterminate: "半选",
		disabled: "禁用",
		valid: "已检查，没问题",
		invalid: "已检查，有错",
	},
};
