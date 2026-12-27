// <underlay> in zh. Keys follow underlay.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "遮罩层",
	description: "页面自建的覆盖层后面的变暗层。Modal、Dialog 和 Drawer 使用浏览器自带的背景。",
	props: {
		open: {
			description: "是否显示。淡入淡出,只在打开时接受点按。",
		},
		contained: {
			description: "只让已定位的父元素变暗,而不是整个窗口。",
		},
	},
	presets: {
		default: "打开",
		shut: "关闭",
	},
	events: {
		press: "被点按了,页面以此关闭其上的覆盖层。",
	},
	demo: {
		text: "遮罩层下的面板。点按变暗的区域即可关闭。",
	},
};
