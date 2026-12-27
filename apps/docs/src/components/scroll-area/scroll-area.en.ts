// The words the docs site shows for <scroll-area>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Scroll area",
	description:
		"A box that scrolls by itself and keeps the scroll to itself. Named, it is a region with its own Tab stop, so the keyboard can scroll it too.",
	props: {
		direction: {
			description: "Which way it scrolls.",
		},
		maxHeight: {
			description: "The most it grows before it scrolls: any CSS length, or pixels.",
		},
		label: {
			description: "What it holds, read out as the name of a region; a named one takes a Tab stop.",
		},
		contain: {
			description: "A flick that reaches the end doesn't carry on into the page behind.",
		},
	},
	presets: {
		default: "Down",
		horizontal: "Across",
	},
	slots: {
		default: "What scrolls.",
	},
	demo: {
		row: "Row %{n}",
	},
};
