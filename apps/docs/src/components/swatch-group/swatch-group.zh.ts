// <swatch-group> in zh. Keys follow swatch-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "色板组",
	description: "多块色板排成网格，放不下时折到下一行。整组只占一个 Tab 停位，方向键在组内各色板之间移动。",
	props: {
		colors: {
			description: "各个颜色，一行一个或以逗号分隔，CSS 接受的任何写法均可。",
		},
		label: {
			description: "这组色板是关于什么的，朗读时一并读出。",
		},
		size: {
			description: "组内所有色板的大小。",
		},
		density: {
			description: "彼此之间留多少空隙。排得紧像一整片颜色，排得松则像一组可供挑选的东西。",
		},
		selection: {
			description: "颜色是否可选，以及一次可选几个。",
		},
		selected: {
			description: "哪些颜色已选中，名称与 colors 相同。",
		},
		border: {
			description: "组内每块色板的描边。",
		},
		rounding: {
			description: "每块色板四角的圆度。",
		},
		disabled: {
			description: "将整组置灰。",
		},
		active: {
			description: "方向键当前停在哪一块色板上。",
		},
	},
	presets: {
		default: "默认",
		picked: "选中一个",
		compact: "紧凑排列",
		multiple: "多选",
		round: "全圆角",
		disabled: "已禁用",
	},
	slots: {
		default: "`<Swatch>` 子元素，取代 colors 中的颜色。",
	},
	events: {
		change: "选中或取消选中某个颜色时触发，附带当前所有已选中的颜色。",
	},
};
