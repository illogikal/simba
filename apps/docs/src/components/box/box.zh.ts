// <box> in zh. Keys follow box.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Box",
	description:
		"用来承载内容的面：Spectrum 背景层之一，带内边距，通常还有边框。需要标题和操作用 Card；凹陷的框用 Well。",
	props: {
		layer: {
			description: "用哪层 Spectrum 背景绘制：页面（底层）、其上的面板（1）、再上一层（2），或无。",
		},
		padding: {
			description: "内边距：Spectrum 间距编号或任意 CSS 间距值。",
		},
		bordered: {
			description: "边缘一圈线，用 Spectrum 卡片的灰色。",
		},
		radius: {
			description: "圆角大小。",
		},
		label: {
			description: "盒子内容的名称，作为屏幕阅读器可跳转区域的名称朗读。",
		},
	},
	slots: {
		default: "盒子里的内容。",
	},
	presets: {
		default: "面板",
		layer2: "面板之上",
		elevated: "浮起",
		region: "命名区域",
	},
	demo: {
		text: "盒子上可以放任何东西。",
	},
};
