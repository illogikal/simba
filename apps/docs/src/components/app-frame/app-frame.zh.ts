// <app-frame> in zh. Keys follow app-frame.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "应用框架",
	description:
		"应用的外壳：页眉、侧边导航、页面本身，以及可选的侧栏和页脚，每个都是屏幕阅读器预期的地标。当框架自身（而不是窗口）变窄时，导航会变成由菜单按钮打开的面板。",
	props: {
		stickyHeader: {
			description: "页面滚动时页眉固定在顶部，导航固定在旁边。",
		},
		navWidth: {
			description: "页面旁导航的宽度：CSS 长度或像素数。",
		},
		asideWidth: {
			description: "侧栏（如有）的宽度。",
		},
		narrowAt: {
			description: "低于这个宽度（框架自身的）时，导航变为由菜单按钮打开的面板。留空：从不。",
		},
		navOpen: {
			description: "面板已打开（仅窄时）。",
		},
		contained: {
			description: "填满容器而不是窗口，用于嵌在页面中的应用；面板只在框架内滑出。",
		},
		navLabel: {
			description: "导航的名称，作为地标名称朗读。",
		},
		menuLabel: {
			description: "打开它的菜单按钮的名称。",
		},
	},
	presets: {
		default: "宽",
		narrow: "窄",
		narrowOpen: "窄，菜单已打开",
	},
	slots: {
		header: "顶部内容：品牌、整个应用的控件。",
		nav: "侧边导航，通常是 SideNav。",
		default: "页面本身。",
		aside: "页面旁的内容：详情、帮助、动态。",
		footer: "底部内容。",
	},
	demo: {
		aside: "当前邮件的详情",
		brand: "Simba 邮件",
		sections: "文件夹",
		inbox: "收件箱",
		sent: "已发送",
		drafts: "草稿",
		page: "页面内容在这里。",
		footer: "页脚",
	},
};
