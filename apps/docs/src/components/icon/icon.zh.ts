// <icon> in zh. Keys follow icon.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "图标",
	description:
		"按名称指定的 Spectrum 工作流图标,以当前文本颜色绘制。当图标本身就能表达含义时,请提供标签;当旁边的文字已表达相同含义时,请将标签留空。",
	props: {
		iconSet: {
			description:
				"名称指的是哪种图标：图标包里的工作流图标，或 Spectrum 的 UI 图标（如 Chevron100，大小写在名称里）。",
		},
		fill: {
			description: "绘制图标所用的颜色，可以是任意 CSS 颜色。留空则沿用周围文字的颜色。",
		},
		name: {
			description:
				"工作流图标名称(`Edit`、`Delete`、`Star` 等)。图标字段会建议所有可用的名称;`iconSet` 为 UI 时是 Spectrum 的 UI 图标(`ChevronDown100`、`Cross100` 等)。",
			placeholder: "例如 Edit",
		},
		size: {
			description: "Spectrum 图标大小。",
		},
		label: {
			description: "无障碍名称。留空:图标将作为装饰性元素,对屏幕阅读器隐藏。",
			placeholder: "例如 Favorite",
		},
		flipRtl: {
			description:
				"在从右到左的页面中镜像图标(适用于箭头等方向相关的图标)。从左到右时没有任何变化:把页面顶部的方向设为从右到左即可看到效果。",
		},
	},
	presets: {
		filled: "自定颜色",
		uiIcon: "UI 图标",
		default: "默认",
		largeLabelled: "大号,带标签",
		directionAware: "方向感知",
		small: "小号",
		lucide: "来自 Lucide",
		tabler: "来自 Tabler",
		phosphor: "来自 Phosphor，双色",
		spinner: "动画加载图标",
	},
};
