// <carousel> in zh. Keys follow carousel.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "轮播",
	description: "一条幻灯片，一次只看见一张，可以按、可以划，也可以自己走。",
	props: {
		index: {
			description: "正看着第几张，从 0 数起。",
		},
		count: {
			description: "一共有几张。轮播自己数它的子元素。",
		},
		perView: {
			description: "一次同时看见几张。多于一张就成了一排架子，一次推一张。",
		},
		autoplay: {
			description: "自己往下走。指针停在上面、键盘在里面、标签页退到后台时都会停；对要求减少动效的人，根本不会开始。",
		},
		interval: {
			description: "每张停留多久，单位毫秒。",
		},
		motion: {
			description: "轮播自行移动时的方式。逐张会让每张停住再换到下一张；连续则永不停歇，像一排标识那样匀速掠过。",
		},
		speed: {
			description: "移动一张幻灯片所需的时间。0 表示交给浏览器自己的平滑滚动；其他数值即这次移动的时长，数值越大越慢。",
		},
		loop: {
			description: "走过最后一张就回到第一张。",
		},
		arrows: {
			description: "两侧的箭头。",
		},
		dots: {
			description: "下面那排圆点。",
		},
		label: {
			description: "这个轮播是做什么的，给单独遇到它的人。",
		},
		previousLabel: {
			description: "往回那个箭头叫什么。",
		},
		nextLabel: {
			description: "往前那个箭头叫什么。",
		},
	},
	presets: {
		default: "默认",
		shelf: "一次三张",
		autoplay: "自己走",
		drifting: "持续流动",
		slowStep: "更慢的切换",
		bare: "不要箭头",
	},
	slots: {
		default: "这些幻灯片。",
	},
	events: {
		change: "换了一张显示，按的、划的或自己走的都算。详情里带着是哪一张。",
	},
	demo: {
		slide: "幻灯片",
	},
};
