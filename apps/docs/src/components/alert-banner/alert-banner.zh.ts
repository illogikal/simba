// <alert-banner> in zh. Keys follow alert-banner.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "警示横幅",
	description:
		"横贯页面或面板顶部的横条，告知关乎整个应用的事，例如连接中断或会话即将结束，并可附上一个应对操作。关于页面某一部分的消息用内联警示，来去短暂的用 Toast。",
	props: {
		variant: {
			description:
				"中性、信息、成功、警告或错误。成功和警告为 simba 新增，使用 Spectrum 自带的成功色和提示色；警告为橙底深色文字。",
		},
		text: {
			description: "消息内容。子元素会替换它。",
		},
		actionLabel: {
			description: "唯一的应对操作，显示为末尾的描边按钮。留空则没有。",
		},
		dismissable: {
			description: "分隔线后的关闭按钮。若横幅必须保留到原因消除，请关闭此项。",
		},
		closeLabel: {
			description: "屏幕阅读器读到的关闭按钮名称。",
		},
		open: {
			description: "是否显示。关闭按钮会将其关闭。",
		},
	},
	presets: {
		default: "默认",
		info: "信息",
		positive: "成功",
		warning: "警告",
		negative: "错误",
		fixed: "不可关闭",
	},
	events: {
		action: "其按钮被按下。",
		close: "其关闭按钮被按下，横幅已关闭。",
	},
	slots: {
		default: "消息内容，代替 text。",
	},
};
