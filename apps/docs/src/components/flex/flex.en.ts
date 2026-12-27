// The words the docs site shows for <flex>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Flex",
	description:
		"Lays its children out in a row or a column, with room between them. It keeps no store of its own, so it costs about what a div does.",
	props: {
		direction: {
			description: "Whether the children run in a row or a column.",
		},
		gap: {
			description:
				"The room between children: a Spectrum spacing number ('300') or any CSS spacing value ('1rem', 'clamp(…)').",
		},
		align: {
			description: "How the children line up across the direction.",
		},
		justify: {
			description: "How the children share the room along the direction.",
		},
		wrap: {
			description: "Children that don't fit go onto another line.",
		},
		inline: {
			description: "Sits in a line of text, as wide as its children, rather than taking a line of its own.",
		},
		padding: {
			description: "Room inside the edge, as gap takes it; up to four values, as CSS padding.",
		},
		list: {
			description: "The children are the items of a list, which a screen reader counts.",
		},
		label: {
			description: "What the group or list is called, read out as its name.",
		},
	},
	slots: {
		default: "The children to lay out.",
	},
	presets: {
		default: "Default",
		column: "Column",
		toolbar: "Ends apart",
		wrapping: "Wrapping",
		css: "CSS values",
	},
};
