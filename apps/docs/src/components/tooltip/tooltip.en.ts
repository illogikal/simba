// The words the docs site shows for <tooltip>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Tooltip",
	description:
		"A short label that comes up beside a control while the pointer rests on it or it has keyboard focus. It names or explains the control: anything to read at length, or to press, belongs in a Popover.",
	props: {
		color: {
			description:
				"A background of its own, any CSS color, in place of the variant's (its mark stays). The words go black or white, whichever reads on it.",
		},
		label: {
			description: "The words it shows. Keep them short: a name or a line.",
		},
		variant: {
			description:
				"Every color a Badge has: neutral and accent; info, positive, notice and negative with a mark before the words; the fourteen named colors, gray to magenta; or clear, the words alone on what is behind them.",
		},
		placement: {
			description: "Which side of the control it opens on. Start and end follow the reading direction.",
		},
		alignment: {
			description: "Where it lines up along that side.",
		},
		tip: {
			description: "The small triangle pointing at the control.",
		},
		delay: {
			description: "How long the pointer rests before it opens, in milliseconds. Keyboard focus opens it at once.",
		},
		disabled: {
			description: "Never opens.",
		},
		open: {
			description: "Whether it is showing. Set it to keep a tooltip up for a tour or a screenshot.",
		},
		shortcut: {
			description:
				"The keys that press the trigger, shown after the label. A Toolbar with shortcuts fills this in for the controls it binds.",
		},
	},
	presets: {
		notice: "Notice",
		purple: "Purple",
		yellow: "Yellow",
		accent: "Accent",
		clear: "Clear",
		custom: "Custom color",
		default: "Default",
		open: "Open",
		below: "Below",
		beside: "Beside",
		info: "Info",
		positive: "Positive",
		negative: "Negative",
		shortcut: "With a shortcut",
	},
	slots: {
		default: "The control it is for: its first child, which it describes with aria-describedby.",
	},
	demo: {
		button: "Copy the link",
	},
};
