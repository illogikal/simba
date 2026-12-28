// The words the docs site shows for <slider>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Slider",
	description:
		"A number picked by sliding a handle along a track. For a figure whose feel matters more than its digits — a volume, a price ceiling, how soft a brush is.",
	props: {
		fillColor: {
			description:
				"The color of the filled part of the track, or of the span between a range's handles, as any CSS color. Empty is Spectrum's own.",
		},
		value: {
			description: "The handle's number. On a range, the first handle's.",
		},
		secondValue: {
			description:
				"The second handle's number, on a range. The two are not kept in order: either can be dragged past the other.",
		},
		min: {
			description: "The lowest it goes.",
		},
		max: {
			description: "The highest it goes.",
		},
		step: {
			description: "How far one arrow key, or one notch of a drag, moves a handle.",
		},
		range: {
			description: "Two handles, with the span between them filled: a from and a to.",
		},
		ramp: {
			description:
				"The track is drawn as a wedge, growing from nothing to its full thickness — for something with no natural units.",
		},
		filled: {
			description: "The track is colored from one end up to the handle.",
		},
		fillFrom: {
			description: "Where the fill starts, for a slider that runs either side of a middle, like a balance control.",
		},
		label: {
			description: "What the number is for, written above the track.",
		},
		showValue: {
			description: "The number itself, at the end of the label row.",
		},
		sideLabel: {
			description: "The label beside the track rather than above it.",
		},
		ticks: {
			description: "How many marks along the track, evenly spaced.",
		},
		tickLabels: {
			description:
				"Words under the marks: one per line or separated by commas. Leave one empty to label only some of them.",
		},
		size: {
			description: "Size of the handle and the track.",
		},
		disabled: {
			description: "The handles cannot be moved.",
		},
		name: {
			description: "What a form would send the number, or the two numbers, under.",
		},
		hideLabel: {
			description: "The label names the handle for a screen reader but isn't drawn, as on a player's scrubber.",
		},
		valueText: {
			description:
				"What the value says in words, shown and read out in place of the number: 1:12 of 3:40 rather than 33. Not for a range.",
		},
	},
	presets: {
		fillColor: "A fill color of its own",
		default: "Default",
		filled: "Filled track",
		fromMiddle: "Filled from the middle",
		range: "Range",
		ramp: "Ramp",
		ticks: "Ticks and labels",
		sideLabel: "Label beside it",
		disabled: "Disabled",
	},
	events: {
		input: "A handle is moving, with the number it is passing through.",
		change: "A handle was let go, with the number it landed on.",
	},
};
