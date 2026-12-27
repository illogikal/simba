// The words the docs site shows for <tour>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Tour",
	description: "A guided walk around a page: a card that stops at one thing after another and says what each is for.",
	props: {
		steps: {
			description:
				"The stops: what each points at, as a CSS selector, and what it says there. A step with no target is shown in the middle of the window.",
		},
		index: {
			description: "Which step is showing, counted from 0.",
		},
		open: {
			description: "The tour is running.",
		},
		overlay: {
			description: "Dim the rest of the page and cut a hole around the thing being pointed at.",
		},
		spotlightPadding: {
			description: "How far outside the target the hole reaches, in pixels.",
		},
		dismissOnEscape: {
			description: "Escape ends the tour.",
		},
		backLabel: {
			description: "What the button back a step is called.",
		},
		nextLabel: {
			description: "What the button on a step is called.",
		},
		doneLabel: {
			description: "What that button says on the last step.",
		},
		skipLabel: {
			description: "What the button that leaves early is called.",
		},
		skippable: {
			description: "Draw the button that leaves early.",
		},
	},
	presets: {
		default: "Default",
		noOverlay: "Without the dim",
		wideSpotlight: "A wider hole",
		noSkip: "No way to skip",
	},
	slots: {
		default: "What the step says, when the step itself does not carry the words.",
	},
	events: {
		start: "The tour started.",
		step: "The tour moved to another step. The detail carries which, and what it points at.",
		end: "The tour finished or was left.",
	},
	demo: {
		start: "Show me around",
		filtersTitle: "Filters",
		filters: "Narrow a long list down to what you were looking for.",
		saveTitle: "Saving",
		save: "Keep a search you know you will want again.",
		shareTitle: "Sharing",
		share: "Send what you are looking at to somebody else.",
	},
};
