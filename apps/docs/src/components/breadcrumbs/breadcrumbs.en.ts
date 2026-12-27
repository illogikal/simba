// The words the docs site shows for <breadcrumbs>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Breadcrumbs",
	description:
		"The trail of where a page sits: each step above it, then the page itself. It is a navigation landmark holding a list of crumbs, and the crumbs are its children.",
	props: {
		label: {
			description:
				"The name of the navigation landmark. A page with more than one navigation gives a screen reader nothing to tell them apart otherwise.",
		},
		compact: {
			description: "Smaller type and tighter spacing, for a trail inside a panel rather than above a page.",
		},
		multiline: {
			description: "Lets the trail wrap, with the current page on a line of its own.",
		},
		size: {
			description: "Size of the trail's text. Simba's own: Spectrum's breadcrumbs come in one size.",
		},
		separator: {
			description: "What stands between two crumbs. Simba's own; Spectrum draws a chevron.",
		},
		overflow: {
			description:
				"Crumbs that don't fit fold into a menu after the first one; the root and the page you are on stay, and picking a folded crumb follows its link.",
		},
		moreLabel: {
			description: "What the button for the folded crumbs is called.",
		},
	},
	presets: {
		default: "Default",
		compact: "Compact",
		multiline: "Multiline",
		large: "Large",
		slash: "Slash separators",
		overflow: "Folded into a menu",
	},
	demo: {
		home: "Home",
		reports: "Reports",
		year: "2026",
		quarter: "Q3",
	},
	slots: {
		default: "The crumbs, as `<BreadcrumbItem>` children. Mark the last one `current`.",
	},
};
