// <box> in de. Keys follow box.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Box",
	description:
		"Eine Fläche für Inhalte: eine der Hintergrundebenen von Spectrum, mit Innenabstand und meist einem Rand. Card bringt Überschrift und Aktionen mit; Well ist der vertiefte Rahmen.",
	props: {
		layer: {
			description:
				"Welcher Spectrum-Hintergrund sie füllt: die Seite (Basis), ein Panel darauf (1), etwas darauf (2) oder keiner.",
		},
		padding: {
			description: "Innenabstand: eine Spectrum-Abstandsstufe oder ein CSS-Abstandswert.",
		},
		bordered: {
			description: "Eine Linie um den Rand, im Grau einer Spectrum-Karte.",
		},
		radius: {
			description: "Wie rund die Ecken sind.",
		},
		label: {
			description:
				"Was die Box enthält; wird als Name eines Bereichs vorgelesen, zu dem ein Screenreader springen kann.",
		},
	},
	slots: {
		default: "Was die Box enthält.",
	},
	presets: {
		default: "Panel",
		layer2: "Auf einem Panel",
		elevated: "Erhöht",
		region: "Benannter Bereich",
	},
	demo: {
		text: "Auf einer Box kann alles Mögliche liegen.",
	},
};
