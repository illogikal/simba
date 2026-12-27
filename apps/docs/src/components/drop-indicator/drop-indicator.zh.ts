// <drop-indicator> in zh. Keys follow drop-indicator.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "落点指示线",
	description: "显示拖动的东西会落在哪里的线，出现在两行之间或两列之间。",
	props: {
		vertical: {
			description: "竖着放，用于落在两列之间。",
		},
		label: {
			description: "这条线的含义，给看不到它的人。不写就对他们隐藏，因为两行之间的一条线本身什么也没说。",
		},
	},
	presets: {
		default: "默认",
		vertical: "竖放",
		labelled: "为读屏软件命名",
	},
};
