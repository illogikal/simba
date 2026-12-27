// The words the docs site shows for <illustrated-message>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Illustrated message",
	description:
		"A drawing, a line saying what has happened, and a line saying what to do about it. For an empty list, a search with no hits, or a page that is not there.",
	props: {
		heading: {
			description: "The line that says what has happened.",
		},
		description: {
			description: "The line that says what to do about it.",
		},
		illustration: {
			description: "Which drawing to show. Pick none to put one of your own in the illustration slot.",
		},
		cta: {
			description: "Make room under the words for a button.",
		},
	},
	presets: {
		default: "Default",
		noResults: "Nothing found",
		error: "Gone",
		wordsOnly: "Words only",
	},
	slots: {
		default: "The line that says what to do about it, when it is not given as `description`.",
		illustration: "A drawing of your own, in place of the built-in ones.",
		heading: "The line that says what has happened, when it is not given as `heading`.",
		cta: "The button under the words. Needs `cta`.",
	},
};
