// The words the docs site shows for <progress-circle>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Progress circle",
	description:
		"Shows that something is loading or how far an operation has got. Indeterminate when the duration is unknown; with a value (0–100) when it is.",
	props: {
		staticWhite: {
			description: "White whatever the theme says, for a circle on a picture or a colored panel.",
		},
		ownColor: {
			description: "A color of the page's own for the filled part of the ring.",
		},
		size: {
			description: "Size of the circle.",
		},
		color: {
			description:
				"Color: Spectrum's blue on grey, or `current` for the surrounding text color (over an image, on a colored background, inside a button).",
		},
		indeterminate: {
			description: "Spins without showing a value. Also the case whenever `value` is not set.",
		},
		value: {
			description: "Progress from 0 to 100. Leave it out (or set `indeterminate`) when the duration is unknown.",
		},
		label: {
			description: "Accessible name of the progress bar.",
		},
	},
	presets: {
		ownColor: "A color of its own",
		default: "Default",
		loadingIndeterminate: "Loading (indeterminate)",
		almostDone: "Almost done",
		overAnImage: "Over an image",
	},
};
