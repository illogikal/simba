// <drop-indicator> in de. Keys follow drop-indicator.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Ablegemarke",
	description: "Die Linie, die zeigt, wo das Gezogene landen würde, zwischen zwei Zeilen oder zwischen zwei Spalten.",
	props: {
		vertical: {
			description: "Steht aufrecht, für ein Ablegen zwischen zwei Spalten.",
		},
		label: {
			description:
				"Was die Linie bedeutet, für wen sie nicht sehen kann. Ohne Beschriftung bleibt sie ihnen verborgen, denn eine Linie zwischen zwei Zeilen sagt nichts.",
		},
	},
	presets: {
		default: "Standard",
		vertical: "Aufrecht",
		labelled: "Für Screenreader benannt",
	},
};
