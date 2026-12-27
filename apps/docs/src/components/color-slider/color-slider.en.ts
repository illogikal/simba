// The words the docs site shows for <color-slider>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Color slider",
	description:
		"One part of a color along a track: the hue a color area is drawn in, or how much color, how light, or how opaque it is.",
	props: {
		channel: {
			description: "Which part of the color the track runs through.",
		},
		color: {
			description: "The color, both ways: set it and the control moves there; move the control and it is rewritten.",
		},
		hue: {
			description: "The hue the other channels are held at while this one runs. The hue track ignores it.",
		},
		vertical: {
			description: "A column rather than a row, as a slider sits beside a color area.",
		},
		length: {
			description: "How long the track is drawn, as CSS writes it.",
		},
		disabled: {
			description: "The track cannot be dragged and is skipped by the keyboard.",
		},
		x: {
			description: "The first axis the color is held at: saturation in HSV, chroma in OKLCH.",
		},
		y: {
			description: "The second axis: brightness in HSV, lightness in OKLCH.",
		},
		alpha: {
			description: "How opaque the color is. The alpha track runs this one from clear to solid.",
		},
		colorSpace: {
			description:
				"Which space the track works in. Either perceptual space keeps one row at one perceived lightness; OKHSV stays inside the gamut.",
		},
		format: {
			description: "How the picked color is written when it leaves: hex, rgb(), hsl() or oklch().",
		},
		colors: {
			placeholder: "#fee8d2, #cfa87a, #658bb2",
			description:
				"A track of the page's own colors instead of one of a color's own axes: CSS colors separated by commas, run through in order.",
		},
		position: {
			description:
				"Where the handle sits along a custom range, 0 to 1. The channels keep their own position in the color itself.",
		},
		validation: {
			description: "Whether what the field holds has been checked, and how it came out.",
		},
		fullWidth: {
			description: "Fill the column the field is in, rather than its own width.",
		},
		helpText: {
			description: "The words underneath, for what the label cannot say on its own.",
		},
		errorText: {
			description: "What to say there instead while it is invalid.",
		},
	},
	presets: {
		default: "Hue",
		saturation: "How much color",
		alpha: "How opaque",
		oklch: "OKLCH lightness",
		okhsv: "OKHSV",
		vertical: "Vertical",
		disabled: "Disabled",
		range: "A range of its own",
		rangeOklch: "A range, mixed in OKLCH",
	},
};
