// The words the docs site shows for <page-header>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Page header",
	description:
		"A page's title, a line on what it is for, and its actions in the same row. The actions move under the title when the header, not the window, runs out of room.",
	props: {
		heading: {
			description: "The page's title.",
		},
		description: {
			description: "A sentence or two under the title.",
		},
		level: {
			description: "Which heading it is in the page's outline; a page's own title is its h1.",
		},
		size: {
			description: "How big the title is drawn, in Spectrum's heading scale.",
		},
		divider: {
			description: "A line under the whole header, between it and the page.",
		},
	},
	presets: {
		default: "With an action",
		divider: "With a divider",
		small: "Section-sized",
	},
	slots: {
		actions: "Buttons for what can be done on the page, at the end of the title's row.",
		default: "Anything under the whole header: breadcrumbs, tabs.",
	},
	demo: {
		action: "Compose",
	},
};
