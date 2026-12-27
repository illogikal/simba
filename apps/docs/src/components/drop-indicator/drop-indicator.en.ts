// The words the docs site shows for <drop-indicator>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Drop indicator",
	description: "The line that shows where a dragged thing would land, between two rows or between two columns.",
	props: {
		vertical: {
			description: "Stands vertical, for a drop between two columns.",
		},
		label: {
			description:
				"What the line means, for a reader who cannot see it. With no label it is hidden from them, because a line between two rows says nothing out loud.",
		},
	},
	presets: {
		default: "Default",
		vertical: "Vertical",
		labelled: "Named for a screen reader",
	},
};
