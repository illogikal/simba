// <well> in zh. Keys follow well.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "凹槽",
	description: "一个低调的框,把某样东西与周围的页面区分开:代码示例、预览、播放器。",
	props: {
		padding: {
			description: "框在内容周围留出的空间。无,用于自带空间的内容。",
		},
		label: {
			description: "框内内容是什么,作为命名区域朗读。留空则框只是装饰。",
		},
	},
	presets: {
		default: "默认",
		noPadding: "无内边距",
		region: "命名区域",
	},
	slots: {
		default: "凹槽框住的内容。",
	},
	demo: {
		text: "凹槽里可以放任何东西:代码示例、预览、播放器。",
	},
};
