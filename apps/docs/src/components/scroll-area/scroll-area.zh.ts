// <scroll-area> in zh. Keys follow scroll-area.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "滚动区域",
	description: "独立滚动、不带动页面的区域。命名后成为有独立 Tab 停留点的区域，键盘也能滚动它。",
	props: {
		direction: {
			description: "滚动方向。",
		},
		maxHeight: {
			description: "开始滚动前的最大高度：CSS 长度或像素数。",
		},
		label: {
			description: "内容名称，作为区域名称朗读；命名后可用 Tab 停留。",
		},
		contain: {
			description: "滚到尽头时不会带动后面的页面。",
		},
	},
	presets: {
		default: "纵向",
		horizontal: "横向",
	},
	slots: {
		default: "滚动的内容。",
	},
	demo: {
		row: "第 %{n} 行",
	},
};
