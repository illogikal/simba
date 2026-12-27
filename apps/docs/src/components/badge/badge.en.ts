// The words the docs site shows for <badge>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Badge",
	description:
		"Badges label a state or a category in a compact way — a status beside a title, a count on a card. The six semantic variants carry meaning; the colors do not, so never let color alone say what happened.",
	props: {
		ownColor: {
			description:
				"A color of the page's own, in place of the variant's. The label stays as it is, so pick something a white label can be read on.",
		},
		label: {
			description:
				'Text of the badge. Written as the tag\'s content (`<Badge> "Draft"`) or as `label=`. With an icon and no label, it becomes the accessible name.',
		},
		variant: {
			description:
				"Meaning or color. `accent`, `informative`, `neutral`, `positive`, `notice` and `negative` are read as meaning; the rest are colors for telling categories apart.",
		},
		size: {
			description: "Size of the badge.",
		},
		icon: {
			description: "Name of a Spectrum workflow icon shown before the label. With no label, the badge is icon-only.",
			placeholder: "e.g. Checkmark",
		},
		hideLabel: {
			description: "Icon-only badge. Keep a `label` so screen readers can name it.",
		},
		fixed: {
			description: "Pins the badge to an edge of whatever contains it, for a badge over a card or an image.",
		},
	},
	presets: {
		ownColor: "A color of its own",
		default: "Default",
		shipped: "Shipped",
		failed: "Failed",
		notice: "Needs review",
		category: "Category",
		large: "Large accent",
		iconOnly: "Icon only",
	},
};
