// The words the docs site shows for <body>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Body",
	description: "Running text in Spectrum's type scale: a paragraph, a description, a message.",
	props: {
		color: {
			description: "A color of its own for the words, any CSS color, through Spectrum's --mod-body-font-color hook.",
		},
		inline: {
			description: "In the line of the text round it rather than a block of its own.",
		},
		noMargin: {
			description: "None of the space Spectrum puts above and below it in a Typography block.",
		},
		text: {
			description: "The words, when the tag has no children of its own.",
		},
		size: {
			description: "Size on Spectrum's body scale, XS to XXXL.",
		},
		serif: {
			description: "Set in Spectrum's serif rather than its sans.",
		},
		strong: {
			description: "Stronger, as Spectrum's strong variant.",
		},
		emphasized: {
			description: "Emphasized: italic in Latin scripts, a heavier weight in Chinese, Japanese and Korean.",
		},
	},
	presets: {
		default: "Default",
		large: "Large",
		serif: "Serif",
		strong: "Strong",
		emphasized: "Emphasized",
	},
	slots: {
		default: "The words of the paragraph.",
	},
};
