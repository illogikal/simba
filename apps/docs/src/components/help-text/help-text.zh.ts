// <help-text> in zh. Keys follow help-text.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "帮助文字",
	description: "字段下面的一句话：该填什么，或者填的哪里不对。",
	props: {
		label: {
			description: "显示的文字。",
		},
		variant: {
			description: "提示用灰色，出错用红色。",
		},
		size: {
			description: "文字大小，与上面的字段相称。",
		},
		icon: {
			description: "在文字前画出警告标记。只用于红色那种。",
		},
		disabled: {
			description: "变灰，用于已关闭的字段。",
		},
	},
	presets: {
		default: "默认",
		error: "哪里出错",
		large: "大",
		disabled: "已停用",
	},
	slots: {
		default: "不用 `label` 传入时的文字。",
	},
};
