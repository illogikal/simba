// The words the docs site shows for <flag>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Flag",
	description:
		"A country's or region's flag, at its own shape and in its own colors, with the country's name for a screen reader. The drawings are lipis's flag-icons (MIT), loaded one at a time like any icon set.",
	props: {
		country: {
			description: "The ISO 3166 code: jp, br, gb; a few regions too, such as gb-sct, eu and un. Any case.",
		},
		square: {
			description: "The 1:1 version, for a round or square spot; the 4:3 one otherwise.",
		},
		size: {
			description: "The flag's height, as a text size: it sits in a line of text.",
		},
		label: {
			description:
				"What a screen reader says. Left empty, the country's name in the page's language, so jp is heard as Japan.",
		},
		decorative: {
			description: "Says nothing to a screen reader: for a flag beside the country's name already written out.",
		},
	},
	presets: {
		default: "Japan",
		large: "Large",
		square: "Square",
		region: "A region (Scotland)",
		named: "With its own name",
	},
};
