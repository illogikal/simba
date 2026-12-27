// <close-button> in zh. Keys follow close-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "关闭按钮",
	description: "用来关闭对话框、消息提示或操作栏的叉号。它不带文字，因此由标签代为朗读。",
	props: {
		size: {
			description: "按钮的尺寸，与它所在的位置相称。",
		},
		static: {
			description: "为彩色背景或照片固定颜色，在那些背景上主题自身的颜色无法辨认。",
		},
		disabled: {
			description: "使按钮停用，指针和键盘都无法操作。",
		},
		label: {
			description: "无障碍名称。按钮不显示文字，屏幕阅读器只能依靠它。",
		},
	},
	presets: {
		default: "默认",
		small: "小",
		staticWhite: "深色背景上",
		staticBlack: "浅色背景上",
		disabled: "已停用",
	},
	events: {
		click: "按钮被按下。",
	},
};
