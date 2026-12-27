// The words the docs site shows for <popover>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Popover",
	description:
		"A card that hangs off something and sits above everything else on the page. The library's menus, lists and calendars are all this with something different inside.",
	props: {
		open: {
			description: "Whether the popover is up.",
		},
		placement: {
			description: "Which side of its anchor it hangs off. It flips to the opposite side when there is no room for it.",
		},
		alignment: {
			description: "Which edge of the anchor it lines up with, on the other axis.",
		},
		tip: {
			description: "Draw Spectrum's little triangle pointing back at the anchor.",
		},
		card: {
			description:
				"Paint a card around the content. Off for content that paints its own, where the popover is position and nothing else.",
		},
		gap: {
			description: "Space between the anchor and the popover, in pixels.",
		},
		matchWidth: {
			description: "Take the anchor's width exactly, the way a list sits under its field.",
		},
		minWidth: {
			description: "Never be narrower than the anchor, the way a menu sits under its button.",
		},
		dismissable: {
			description: "Escape and a press outside put it away. Off for a popover the page closes itself.",
		},
		label: {
			description:
				"What the popover is called, for a screen reader, when it is a thing of its own rather than a list belonging to a field.",
		},
	},
	presets: {
		default: "Default",
		withTip: "With a tip",
		beside: "Beside its anchor",
		above: "Above its anchor",
	},
	slots: {
		default: "Whatever goes in the popover.",
	},
	events: {
		open: "The popover went up or came down, by any route.",
		dismiss: "The reader put it away: Escape, a press outside, or Tab.",
	},
	demo: {
		open: "Show the popover",
		text: "A popover holds anything a page wants to put beside something: a few words, a form, a list.",
	},
};
