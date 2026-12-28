// The words the docs site shows for <color-field>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Color field",
	description:
		"A text field holding a color, with a swatch at the end that opens a picker. Anything the browser reads is accepted — a hex, a name, an rgb — and what comes back out is written one way.",
	props: {
		clearable: {
			description: "Draws the cross that empties the field.",
		},
		value: {
			description: "The color. Written in the chosen format once it reads as a color and the field is left.",
		},
		label: {
			description: "The words above the field.",
		},
		placeholder: {
			description: "The ghost inside the field, before anything is typed.",
		},
		size: {
			description: "How big the field is.",
		},
		quiet: {
			description: "Draws it with a line under it rather than a box.",
		},
		sideLabel: {
			description: "Puts the label beside the field rather than above it.",
		},
		fullWidth: {
			description: "Lets the field take the whole width it is given.",
		},
		disabled: {
			description: "The field takes nothing and is skipped by the keyboard.",
		},
		readOnly: {
			description: "The color can be read and copied but not changed.",
		},
		required: {
			description: "It has to be filled in before a form is sent.",
		},
		validation: {
			description: "What the page says about the color. One that is not a color is wrong whatever this says.",
		},
		helpText: {
			description: "The line under the field.",
		},
		errorText: {
			description: "The line under the field when the color is wrong, in place of the help.",
		},
		name: {
			description: "What the field is called when it is sent with a form.",
		},
		colorSpace: {
			description: "Which space the picker works in and the value is written in.",
		},
		format: {
			description: "The shape the color is written in: hex, rgb, hsl or oklch.",
		},
		alpha: {
			description: "Lets the color be see-through, and gives the picker an alpha slider.",
		},
		spacePicker: {
			description: "Lets the reader change the color space from inside the picker.",
		},
		mode: {
			description: "What the field is for: a whole color, a hue on its own, or an opacity on its own.",
		},
		variables: {
			description: "Lets a CSS variable stand in for a color, kept as written and shown as it resolves.",
		},
		placeholderColor: {
			description: "A color shown in the swatch while the field is empty. Never written back.",
		},
		resolved: {
			description: "What the variable in the field comes out as on this page. Worked out, not set.",
		},
		chain: {
			description: "The variables the one in the field resolves through, in order. Worked out, not set.",
		},
		palette: {
			description: "Colors offered before the area, one per line or separated by commas.",
		},
		open: {
			description: "Whether the picker is up.",
		},
		variant: {
			description: "How the picker picks the hue: a slider under the square (area), or a ring around it (wheel).",
		},
		eyedropper: {
			description:
				"A button in the picker that takes a color from anywhere on the screen. Only drawn where the browser has one (Chrome and Edge).",
		},
		recent: {
			description: "Remember the colors picked here and offer them again, newest first. Kept in memory only.",
		},
		recentColors: {
			description: "The remembered colors, newest first. A page can fill it to carry them over.",
		},
	},
	events: {
		change: "The color settled: typed and finished with, or picked.",
		input: "The color while a slider is still moving, or while it is still being typed.",
		open: "The picker went up or came down.",
	},
	presets: {
		hue: "Hue only",
		opacity: "Opacity only",
		default: "Default",
		named: "A color by name",
		palette: "With colors to hand",
		alpha: "See-through",
		oklch: "In OKLCH",
		invalid: "Not a color",
		sideLabel: "Label beside it",
		disabled: "Disabled",
		wheel: "A ring for the hue",
		recent: "Recent colors",
	},
};
