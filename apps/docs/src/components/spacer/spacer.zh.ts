// <spacer> in zh. Keys follow spacer.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Spacer",
	description: "Flex 中的空白：占满剩余空间，把后面的内容推到另一端；或占固定大小。屏幕阅读器会跳过它。",
	props: {
		size: {
			description: "留空：占满剩余空间。设置：正好这么多，可用 Spectrum 间距编号或 CSS 值。",
		},
	},
	presets: {
		default: "剩余全部",
		fixed: "固定大小",
	},
};
