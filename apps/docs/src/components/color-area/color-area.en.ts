// The words the docs site shows for <color-area>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Color area",
	description:
		"The square that picks how much color there is and how light it is, with the hue coming from a slider or a wheel beside it.",
	props: {
		color: {
			description: "The color, both ways: set it and the control moves there; move the control and it is rewritten.",
		},
		hue: {
			description: "The hue the square is drawn in, 0 to 360. A slider or a wheel sets it.",
		},
		size: {
			description: "How wide and tall the square is drawn, as CSS writes it.",
		},
		disabled: {
			description: "The square cannot be dragged and is skipped by the keyboard.",
		},
		x: {
			description: "Across the square: how much color. Saturation in HSV, chroma in OKLCH.",
		},
		y: {
			description: "Up the square: how light. Value in HSV, lightness in OKLCH.",
		},
		alpha: {
			description: "How opaque the picked color is. It shows through the handle's chequerboard.",
		},
		colorSpace: {
			description:
				"Which space the square works in. OKLCH keeps one row at one perceived lightness; OKHSV does too and has no out-of-gamut corner.",
		},
		format: {
			description: "How the picked color is written when it leaves: hex, rgb(), hsl() or oklch().",
		},
		mode: {
			description:
				"Which two things the square picks. The rainbow modes run every hue across it, so it picks a hue without a wheel beside it.",
		},
		validation: {
			description: "Whether what the field holds has been checked, and how it came out.",
		},
		helpText: {
			description: "The words underneath, for what the label cannot say on its own.",
		},
		errorText: {
			description: "What to say there instead while it is invalid.",
		},
	},
	presets: {
		default: "Default",
		oklch: "OKLCH",
		okhsv: "OKHSV",
		muted: "A muted color",
		disabled: "Disabled",
		rainbow: "Rainbow",
		rainbowSaturation: "Rainbow by strength",
		rainbowOklch: "Rainbow in OKLCH",
	},
};
