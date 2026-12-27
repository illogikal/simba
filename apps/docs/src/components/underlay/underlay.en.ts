// The words the docs site shows for <underlay>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Underlay",
	description:
		"The dimmed layer behind an overlay a page builds itself. Modal, Dialog and Drawer use the browser's own backdrop instead.",
	props: {
		open: {
			description: "Whether it is showing. It fades in and out, and takes presses only while open.",
		},
		contained: {
			description: "Dims its positioned parent rather than the whole window.",
		},
	},
	presets: {
		default: "Open",
		shut: "Shut",
	},
	events: {
		press: "It was pressed, which is how a page closes the overlay over it.",
	},
	demo: {
		text: "The panel under the underlay. Press the dimmed area to shut it.",
	},
};
