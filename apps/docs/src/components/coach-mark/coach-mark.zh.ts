// <coach-mark> in zh. Keys follow coach-mark.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "引导提示",
	description: "产品导览停靠的卡片：一个标题、一张图、关于页面上某一件事的几句话，以及把导览推进下去的按钮。",
	props: {
		title: {
			description: "标题：这一站要讲的那一件事。",
		},
		step: {
			description: "这是第几站。只有和总数一起时才显示。",
		},
		steps: {
			description: "导览一共有几站。只有和当前站一起时才显示。",
		},
		image: {
			description: "文字上方的一张图或一段短视频，用网址给出。",
		},
		imageAlt: {
			description: "图里是什么，给看不见它的人。",
		},
		mobile: {
			description: "窄版式：按钮撑开，菜单挪位，就是 Spectrum 在手机上的画法。",
		},
		open: {
			description: "卡片是否显示。导览走到这一站时出现，离开后收起。",
		},
	},
	presets: {
		default: "默认",
		withImage: "带图",
		alone: "单独一张",
		mobile: "窄版",
		shut: "收起",
	},
	slots: {
		menu: "标题旁的菜单，用来退出或跳过导览。",
		footer: "推进导览的按钮。",
		default: "这一站要说的内容。",
	},
	demo: {
		body: "把一长串列表收窄到你要找的那些。",
		previous: "上一步",
		next: "下一步",
		show: "显示提示",
		hide: "隐藏提示",
	},
};
