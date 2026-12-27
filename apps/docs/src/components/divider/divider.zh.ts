// <divider> in zh. Keys follow divider.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "分隔线",
	description: "把页面的一部分与下一部分分开的线，需要时中间可以放字。",
	props: {
		size: {
			description: "线有多粗。",
		},
		vertical: {
			description: "竖着放，用在并排的两样东西之间。",
		},
		static: {
			description: "在照片或色块上保持自己的颜色，页面原本的颜色在那里会看不见。",
		},
		label: {
			description: "线中间的字。没有字时，这条线对读屏软件隐藏，因为线不是用来念的。",
		},
	},
	presets: {
		default: "默认",
		large: "粗",
		small: "细",
		labelled: "中间带字",
		vertical: "竖放",
	},
};
