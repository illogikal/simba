// The words the docs site shows for <code>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Code",
	description: "A name, a value or a line of code, in Spectrum's code face.",
	props: {
		color: {
			description: "A color of its own for the words, any CSS color, through Spectrum's --mod-code-font-color hook.",
		},
		inline: {
			description: "In the line of the text round it rather than a block of its own.",
		},
		noMargin: {
			description: "None of the space Spectrum puts above and below it in a Typography block.",
		},
		pre: {
			description: "A block of code that keeps its line breaks and spaces, in a <pre>.",
		},
		text: {
			description: "The words, when the tag has no children of its own.",
		},
		size: {
			description: "Size on Spectrum's code scale, XS to XL.",
		},
		strong: {
			description: "Stronger, as Spectrum's strong variant.",
		},
		emphasized: {
			description: "Emphasized: italic in Latin scripts, a heavier weight in Chinese, Japanese and Korean.",
		},
	},
	presets: {
		block: "Block of code",
		default: "Default",
		large: "Large",
		strong: "Strong",
	},
	slots: {
		default: "The code.",
	},
};
