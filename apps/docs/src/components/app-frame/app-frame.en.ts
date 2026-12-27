// The words the docs site shows for <app-frame>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "App frame",
	description:
		"The shell of an app: a header, a navigation down the side, the page, and an aside and footer if it has them, each the landmark a screen reader expects. When the frame, not the window, is narrow, the navigation becomes a panel opened from a menu button.",
	props: {
		stickyHeader: {
			description: "The header stays at the top while the page scrolls, and the navigation beside it.",
		},
		navWidth: {
			description: "How wide the navigation is beside the page: any CSS length, or pixels.",
		},
		asideWidth: {
			description: "How wide the aside is, when there is one.",
		},
		narrowAt: {
			description:
				"Below this width – the frame's own – the navigation becomes a panel opened by a menu button. Empty: never.",
		},
		navOpen: {
			description: "The panel is open (narrow only).",
		},
		contained: {
			description:
				"Fills what holds it rather than the window, for an app shown inside a page; the panel slides over the frame alone.",
		},
		navLabel: {
			description: "What the navigation is called, read out as its landmark's name.",
		},
		menuLabel: {
			description: "What the menu button that opens it is called.",
		},
	},
	presets: {
		default: "Wide",
		narrow: "Narrow",
		narrowOpen: "Narrow, menu open",
	},
	slots: {
		header: "What goes across the top: the brand, the controls for the whole app.",
		nav: "The navigation down the side, usually a SideNav.",
		default: "The page.",
		aside: "Something beside the page: details, help, activity.",
		footer: "What goes along the bottom.",
	},
	demo: {
		aside: "Details of the open message",
		brand: "Simba Mail",
		sections: "Folders",
		inbox: "Inbox",
		sent: "Sent",
		drafts: "Drafts",
		page: "The page goes here.",
		footer: "A footer",
	},
};
