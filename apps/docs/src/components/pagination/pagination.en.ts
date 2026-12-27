// The words the docs site shows for <pagination>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Pagination",
	description:
		"The way through a list too long for one screen, in the three shapes Spectrum draws: Previous and Next, a box to type a page number into, or a numbered button per page.",
	props: {
		variant: {
			description: "Which of the three shapes to draw.",
		},
		page: {
			description: "The page being looked at, counted from 1.",
		},
		total: {
			description: "How many pages there are.",
		},
		size: {
			description: "Size of the buttons.",
		},
		label: {
			description: "What the whole thing is called, for a screen reader.",
		},
		siblings: {
			description: "How many numbered buttons to draw either side of the current page, before a gap.",
		},
		previousLabel: {
			description: "What the button to the page before is called.",
		},
		nextLabel: {
			description: "What the button to the page after is called.",
		},
		pageLabel: {
			description: "What the page field is called, for a screen reader.",
		},
		ofLabel: {
			description: "The word between the page number and how many pages there are.",
		},
		disabled: {
			description: "Switched off: nothing can be pressed or typed.",
		},
	},
	presets: {
		default: "Default",
		explicit: "Type a page number",
		numbered: "A button per page",
		fewPages: "Few enough to draw",
		disabled: "Disabled",
	},
	events: {
		change: "The page changed, with the page it landed on.",
	},
};
