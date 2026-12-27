// The words the docs site shows for <loading>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Loading",
	description:
		"A wait, drawn: the progress circle — or an icon of your own, turning — put where the wait is. In the line, in the middle of a panel, over a panel, or over the page.",
	props: {
		active: {
			description: "Something is being waited for. Bind it and the spinner comes and goes with it.",
		},
		placement: {
			description: "Where the spinner goes, and whether what is behind it is dimmed.",
		},
		size: {
			description: "Size of the spinner.",
		},
		label: {
			description: "What is being waited for. Read out even when the words are not drawn.",
		},
		showLabel: {
			description: "Draw the label under the spinner as well as reading it out.",
		},
		icon: {
			description: "A workflow icon to turn in place of the progress circle.",
		},
		delay: {
			description:
				"How long to wait before drawing anything, in milliseconds. A wait that ends sooner shows nothing at all.",
		},
		value: {
			description: "How far through it is, 0 to 100. Leave it empty for a wait of unknown length.",
		},
		current: {
			description: "Draw it in the color of the text around it, for a picture or a colored panel.",
		},
		spinner: {
			description:
				"One of the animated spinners in place of the progress circle (ring-resize, 3-dots-bounce, …): 58 from svg-spinners and SVG Loaders. It moves by itself, and stands still when reduced motion is asked for.",
		},
	},
	presets: {
		partWayThrough: "Part of the way through",
		unknownLength: "A wait of unknown length",
		default: "Default",
		inAPanel: "In a panel",
		overAPanel: "Over a panel",
		anIcon: "An icon of your own",
		delayed: "After a delay",
		aSpinner: "An animated spinner",
	},
	demo: {
		panel: "What the panel is for",
	},
};
