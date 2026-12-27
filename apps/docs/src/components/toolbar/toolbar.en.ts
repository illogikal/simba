// The words the docs site shows for <toolbar>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Toolbar",
	description:
		"A row of controls the keyboard treats as one stop: Tab comes in on the control last used, the arrow keys move between them, and Tab leaves. Text fields keep their arrow keys.",
	props: {
		size: {
			description:
				"One size for the controls in it: each control that wasn't given a size of its own takes this. Auto leaves them as they are.",
		},
		overflow: {
			description:
				"Buttons that don't fit go into a More menu at the end instead of onto another line. Only buttons move; a picker or a search stays.",
		},
		moreLabel: {
			description: "What the More menu’s button is called.",
		},
		label: {
			description: "What the controls are for, read out as the toolbar's name; needed when a page has more than one.",
		},
		wrap: {
			description: "Controls that don't fit go onto another line, rather than being cut off.",
		},
		gap: {
			description: "The room between controls: a Spectrum spacing number or any CSS spacing value.",
		},
		plainTabbing: {
			description: "Turns the arrow keys off and leaves every control its own Tab stop.",
		},
		shortcuts: {
			description:
				"Keys that press its controls from anywhere on the page while the toolbar is there: mod+s=Save, one per line or comma-separated. The right side is a control's data-action, id or label; mod is ⌘ on a Mac and Ctrl elsewhere. Never while typing in a text field.",
		},
	},
	presets: {
		small: "Small controls",
		overflow: "More menu",
		default: "Arrow keys",
		plainTabbing: "Every control a Tab stop",
		shortcuts: "Keyboard shortcuts",
	},
	slots: {
		default: "The controls, in order.",
	},
	demo: {
		bold: "Bold",
		italic: "Italic",
		underline: "Underline",
		style: "Style",
		body: "Body",
		heading: "Heading",
		find: "Find",
		text: "Sample text",
		sample: "Press Bold, Italic or Underline above and watch these words change.",
	},
};
