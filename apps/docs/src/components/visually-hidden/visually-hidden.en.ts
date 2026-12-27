// The words the docs site shows for <visually-hidden>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Visually hidden",
	description:
		"Words a screen reader reads and the page doesn't show: a column's name over its tick boxes, what an icon does. With focusable it shows once Tab reaches it, as a skip link should.",
	props: {
		focusable: {
			description: 'Shown while something inside it has keyboard focus: a "Skip to content" link.',
		},
	},
	slots: {
		default: "The words, or the link, to hide.",
	},
	presets: {
		default: "Hidden words",
		skipLink: "Skip link",
	},
	demo: {
		note: "Nothing shows here, but a screen reader reads “Three new messages”.",
		hidden: "Three new messages",
		tab: "Press Tab: the link below appears while it has focus.",
		skip: "Skip to content",
	},
};
