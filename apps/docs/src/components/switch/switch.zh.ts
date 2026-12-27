// <switch> in zh. Keys follow switch.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "开关",
	description: "拨动即刻生效的设置。适用于无需确认的场景；需要由表单稍后提交的选择请用复选框。",
	props: {
		label: {
			description: "开关旁的文字，说明它控制什么。",
		},
		size: {
			description: "开关及其文字的尺寸。",
		},
		checked: {
			description: "是否已打开。",
		},
		emphasized: {
			description: "强调样式的开关，用于较重要的设置。",
		},
		readOnly: {
			description: "可读取、可聚焦，但不能拨动；指针会表明这一点，屏幕阅读器也会读出。",
		},
		disabled: {
			description: "既不能读取也不能拨动。",
		},
		labelFirst: {
			description: "文字在前、开关在末尾，适用于成列的设置项。",
		},
		name: {
			description: "表单提交时使用的名称。",
		},
		value: {
			description: "打开时表单提交的值。",
		},
		fullWidth: {
			description: "占满所在的列，而不只是文字的宽度。",
		},
		helpText: {
			description: "下方的说明文字，补充标签说不完的内容。",
		},
	},
	presets: {
		default: "默认",
		on: "已打开",
		settingsRow: "一行设置",
		readOnly: "只读",
		disabled: "禁用",
	},
	events: {
		change: "开关被拨动，并带有当前是否打开及其值。",
	},
};
