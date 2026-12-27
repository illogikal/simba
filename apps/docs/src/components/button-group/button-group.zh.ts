// <button-group> in zh. Keys follow button-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "按钮组",
	description: "对话框、表单或卡片末尾的那几个按钮——属于同一组、被当作一个整体来读的按钮。",
	props: {
		size: {
			description: "组内按钮的大小。S 还会缩小按钮之间的间隔；M 则让每个按钮保持自己的大小。",
		},
		vertical: {
			description: "把按钮竖着排成一列，宽度统一为最宽的那个。",
		},
		alignment: {
			description: "地方有余时按钮靠在哪一侧。",
		},
		label: {
			description: "这组按钮是做什么的，会先被读出来。",
		},
	},
	presets: {
		default: "默认",
		vertical: "竖排",
		end: "靠末端",
		compact: "紧凑",
		large: "大号",
	},
	slots: {
		default: "各个按钮。",
	},
	demo: {
		save: "保存",
		cancel: "取消",
	},
};
