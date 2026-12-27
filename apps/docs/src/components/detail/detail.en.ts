// The words the docs site shows for <detail>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Detail",
	description: "Spectrum's small capitals: the label over a group, or when something happened.",
	props: {
		color: {
			description: "A color of its own for the words, any CSS color, through Spectrum's --mod-detail-font-color hook.",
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
			description: "Size on Spectrum's detail scale, S to XL.",
		},
		light: {
			description: "Spectrum's lighter weight for a detail.",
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
		light: "Light",
		serif: "Serif",
	},
	slots: {
		default: "The words of the detail.",
	},
};
