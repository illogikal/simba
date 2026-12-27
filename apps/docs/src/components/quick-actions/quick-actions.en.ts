// The words the docs site shows for <quick-actions>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Quick actions",
	description:
		"The little bar of buttons that appears over a thing — a card, a picture, a row — with the two or three things you would do to it.",
	props: {
		open: {
			description: "Whether the bar is up. A page usually leaves this to onHover.",
		},
		onHover: {
			description:
				"Show the bar while the pointer is over the thing it belongs to, or while anything in there has the keyboard.",
		},
		placement: {
			description: "Which corner of that thing it sits in.",
		},
		label: {
			description: "What the set of buttons is for, read out as the name of the group.",
		},
		overlay: {
			description:
				"A scrim behind the buttons, for a bar over a picture where they would otherwise have nothing to stand on.",
		},
		disabled: {
			description: "No bar at all. Not a dimmed one — a disabled bar is simply not drawn.",
		},
	},
	presets: {
		default: "Default",
		bottomStart: "Bottom left",
		overlay: "Over a picture",
		always: "Always showing",
	},
	slots: {
		default: "The buttons: ActionButton, usually icon-only and quiet.",
	},
	demo: {
		edit: "Edit",
		delete: "Delete",
		hover: "Hover or tab in",
	},
};
