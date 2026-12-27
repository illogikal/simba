// The words the docs site shows for <heading>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Heading",
	description:
		"The title of a page or a section, in Spectrum's type scale. The outline level follows the size unless it is given.",
	props: {
		color: {
			description: "A color of its own for the words, any CSS color, through Spectrum's --mod-heading-font-color hook.",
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
			description: "Size on Spectrum's heading scale, XXS to XXXL.",
		},
		weight: {
			description: "Spectrum's heavy or light weight; default is its own.",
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
		level: {
			description:
				"Which heading it is in the page's outline, 1 to 6. 0 works it out from the size: XL and up is 1, L is 2, M is 3 and so on.",
		},
	},
	presets: {
		default: "Default",
		large: "Large",
		heavy: "Heavy",
		light: "Light",
		serif: "Serif",
		emphasized: "Emphasized",
	},
	slots: {
		default: "The words of the heading.",
	},
};
