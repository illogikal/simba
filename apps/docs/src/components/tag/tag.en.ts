// The words the docs site shows for <tag>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Tag",
	description:
		"One thing that has been chosen or applied, drawn as a chip, with an optional mark in front of it and a cross to take it away. A tag with a cross is a choice the reader can undo; one without is a label.",
	props: {
		label: {
			description: "The words of the tag.",
		},
		size: {
			description: "Size of the tag.",
		},
		icon: {
			description: "A workflow icon in front of the words.",
		},
		avatar: {
			description:
				"A face in front of the words, where the tag stands for a person. A tag shows a face or a symbol, not both.",
		},
		removable: {
			description: "Puts a cross at the end. It reports that the tag should go and takes nothing away by itself.",
		},
		selected: {
			description: "Draws it as picked.",
		},
		emphasized: {
			description: "Draws a picked tag in the accent color rather than grey.",
		},
		invalid: {
			description: "Something is wrong with this one — too many, not allowed, not found.",
		},
		disabled: {
			description: "Greys it out and does nothing when pressed.",
		},
		value: {
			description:
				"What it stands for, where the words shown are not the thing itself. It is what goes out with the remove event.",
		},
		listRole: {
			description:
				"What this tag is in the list around it. A tag on its own has none: 'listitem' outside a list is a lie a checker will catch.",
		},
		color: {
			description: "Which of the Badge's colors this tag takes. `none` is the ordinary grey one.",
		},
		soft: {
			description: "The same color held back: a tint behind the words rather than under them.",
		},
		ownColor: {
			description:
				"A color of the page's own, as any CSS color. It beats `color`, and it beats `--mod-tag-color` set in a stylesheet.",
		},
	},
	presets: {
		default: "Default",
		removable: "With a cross",
		icon: "With an icon",
		avatar: "With a face",
		selected: "Picked",
		invalid: "Something is wrong",
		disabled: "Disabled",
	},
	slots: {
		default: "The words of the tag, where they are not plain text.",
	},
	events: {
		remove: "When the cross is pressed, with what the tag stands for.",
	},
};
