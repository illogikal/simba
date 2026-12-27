// <floating-action-button> in zh. Keys follow floating-action-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "浮动操作按钮",
	description: "浮在页面之上的圆按钮，用于这里主要要做的那一件事：写条消息、添一条记录、发起通话。",
	props: {
		variant: {
			description: "按钮有多显眼。",
		},
		icon: {
			description: "按钮上是哪个图标。",
		},
		label: {
			description: "按钮做什么，给看不到图标的人。",
		},
		disabled: {
			description: "按钮按不动，键盘也会跳过。",
		},
		size: {
			description: "按钮及其图标的大小。",
		},
	},
	presets: {
		default: "默认",
		secondary: "次要",
		disabled: "停用",
		danger: "危险",
		light: "在图片之上",
		large: "大",
		small: "小",
	},
	events: {
		click: "按钮被按下。",
	},
};
