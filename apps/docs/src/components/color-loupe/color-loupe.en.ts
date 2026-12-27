// The words the docs site shows for <color-loupe>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Color loupe",
	description:
		"The bubble that rises above a dragged handle to show the color under a finger, which would otherwise be covering the very thing being picked.",
	props: {
		color: {
			description: "The color the bubble is filled with.",
		},
		open: {
			description: "The bubble is up. The color components raise it while a drag is in progress.",
		},
		disabled: {
			description: "The control it belongs to cannot be used.",
		},
		flipped: {
			description:
				"Turned over, hanging below the handle. A loupe near the top of the window would be drawn off the edge otherwise.",
		},
	},
	presets: {
		default: "Up",
		closed: "Down",
		flipped: "Turned over",
	},
};
