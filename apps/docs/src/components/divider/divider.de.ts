// <divider> in de. Keys follow divider.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Trennlinie",
	description:
		"Die Linie, die einen Teil der Seite vom nächsten trennt, mit Worten in der Mitte, wenn sie welche braucht.",
	props: {
		size: {
			description: "Wie kräftig die Linie ist.",
		},
		vertical: {
			description: "Steht aufrecht, zwischen zwei Dingen nebeneinander.",
		},
		static: {
			description: "Hält ihre Farbe über einem Bild oder einer Farbfläche, wo die der Seite verloren ginge.",
		},
		label: {
			description:
				"Worte in der Mitte der Linie. Ohne sie bleibt die Linie Screenreadern verborgen, denn eine Linie liest man nicht vor.",
		},
	},
	presets: {
		default: "Standard",
		large: "Groß",
		small: "Klein",
		labelled: "Mit Worten in der Mitte",
		vertical: "Aufrecht",
	},
};
