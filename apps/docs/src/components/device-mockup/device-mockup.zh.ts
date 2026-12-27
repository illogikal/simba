// <device-mockup> in zh. Keys follow device-mockup.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "设备外框",
	description: "把截图放进设备里：浏览器窗口、手机，或两者一起，用在介绍作品的页面上。",
	props: {
		kind: {
			description: "屏幕放在哪种设备里。",
		},
		screen: {
			placeholder: "/images/screen.svg",
			description: "浏览器窗口里的图片。",
		},
		phoneScreen: {
			placeholder: "/images/screen-small.svg",
			description: "手机里的图片。",
		},
		url: {
			placeholder: "simba.dev",
			description: "地址栏里显示的内容。",
		},
		alt: {
			description: "告诉屏幕阅读器这些图片是什么。不填就当作装饰并略过。",
		},
		shadow: {
			description: "用阴影把设备从页面上托起来。",
		},
		wide: {
			description: "更宽的浏览器窗口，给需要地方的截图。",
		},
	},
	presets: {
		default: "默认",
		phone: "手机",
		both: "两者",
		flat: "无阴影",
	},
	demo: {
		page: "这里放你的页面",
		app: "这里放你的应用",
	},
	slots: {
		browser: "浏览器窗口里显示的内容，用来替代图片。",
		phone: "手机里显示的内容，用来替代图片。",
	},
};
