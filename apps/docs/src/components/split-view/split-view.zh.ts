// <split-view> in zh. Keys follow split-view.en.ts; tools/docs-registry.ts assembles them.
export default {
	demo: {
		pane1: "导航",
		pane2: "内容",
		pane3: "详情",
		pane4: "备注",
	},
	name: "分割视图",
	description: "两到四个窗格，以及每一对之间的分隔条来分配空间。读者拖动分隔条，把更多窗口留给正在使用的一侧。",
	props: {
		split: {
			description: "第一个窗格占用的空间比例（百分比）。",
		},
		min: {
			description: "第一个窗格可分得的最小空间。",
		},
		max: {
			description: "第一个窗格可分得的最大空间。",
		},
		vertical: {
			description: "上下排列而非左右排列。",
		},
		resizable: {
			description: "分隔条可拖动。关闭后，它只是两个窗格之间的一条线。",
		},
		collapsible: {
			description:
				"分隔条两侧的窗格都可以完全折叠：把分隔条拖过该窗格的最小值，或在其上按下回车。折叠适用于两个窗格；三个或四个时只改变大小，不会折叠。",
		},
		collapsed: {
			description: "有一个窗格已折叠。",
		},
		collapsedSide: {
			description: "折叠的是哪个窗格：分隔条之前的，还是之后的。",
		},
		sizes: {
			description: "三个或四个窗格时，每个窗格各占的百分比。留空则平均分配；两个窗格则使用分割位置。",
		},
		gripper: {
			description: "在分隔条上绘制握柄，使它看起来可以抓取。",
		},
		panes: {
			description: "此演示显示多少个窗格。视图本身会统计收到的子元素。",
		},
		label: {
			description: "分隔条的名称，供屏幕阅读器读出。",
		},
		step: {
			description: "按一次方向键分隔条移动的距离。",
		},
		disabled: {
			description: "分隔条无法移动。",
		},
	},
	presets: {
		default: "默认",
		plain: "仅一条分隔条",
		vertical: "上下排列",
		collapsible: "可折叠的首个窗格",
		fixed: "固定",
		three: "三个窗格",
		four: "四个窗格",
	},
	slots: {
		default: "按顺序排列的窗格。每一对之间会出现一条分隔条，最多四个窗格。",
	},
	events: {
		input: "分隔条正在移动，并带有当前位置。",
		change: "分隔条已松开，并带有最终位置以及是否有窗格已折叠。",
	},
};
