// The words the docs site shows for <well>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Well",
	description: "A quiet frame that sets something apart from the page round it: a code sample, a preview, a player.",
	props: {
		padding: {
			description: "How much room the frame keeps round its content. None is for content that brings its own.",
		},
		label: {
			description: "What the framed content is, read out as a named region. Empty leaves the frame as decoration.",
		},
	},
	presets: {
		default: "Default",
		noPadding: "No padding",
		region: "A named region",
	},
	slots: {
		default: "What the well frames.",
	},
	demo: {
		text: "Anything at all can go in a well: a code sample, a preview, a player.",
	},
};
