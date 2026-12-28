// The words the docs site shows for <color-editor>. Assembled by tools/docs-registry.ts.
export default {
	name: "Color editor",
	description:
		"The pieces of a color picker, laid out on the page: the page's own colors, the recent ones, a square with a hue slider or a ring, an alpha slider, an eyedropper and a choice of color space. A color field opens one in its popover.",
	props: {
		value: {
			description: "The color, in any CSS syntax; written in the chosen format once picked.",
		},
		label: {
			description: "What it is a color of, read out with the group.",
		},
		colorSpace: {
			description: "Which space the square and the sliders work in.",
		},
		format: {
			description: "How a picked color is written.",
		},
		variant: {
			description: "A slider under the square for the hue (area), or a ring around it (wheel).",
		},
		alpha: {
			description: "Whether the color can be see-through. Off, there is no alpha slider.",
		},
		palette: {
			description: "The page's own colors, offered first: one per line or separated by commas.",
		},
		spacePicker: {
			description: "Let the reader change the color space.",
		},
		eyedropper: {
			description:
				"A button that takes a color from anywhere on the screen. Only drawn where the browser has one (Chrome and Edge).",
		},
		recent: {
			description: "Remember the colors picked here and offer them again, newest first. Kept in memory only.",
		},
		recentColors: {
			description: "The remembered colors, newest first. A page can fill it to carry them over.",
		},
		recentLimit: {
			description: "How many recent colors to remember.",
		},
		size: {
			description: "How wide the square is.",
		},
		disabled: {
			description: "Shown, but nothing can be picked.",
		},
	},
	events: {
		change: "A color was picked: the square or a slider let go, a swatch pressed, or the eyedropper used.",
		input: "The color while the square or a slider is still moving.",
	},
	presets: {
		default: "Default",
		wheel: "A ring for the hue",
		palette: "With colors to hand",
		recent: "Recent colors",
		oklch: "In OKLCH",
		opaque: "No transparency",
		disabled: "Disabled",
	},
};
