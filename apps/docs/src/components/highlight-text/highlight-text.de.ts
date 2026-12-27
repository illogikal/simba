// <highlight-text> in de. Keys follow highlight-text.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Textmarker",
	description: "Ein Marker: Wörter mit einem Farbstreifen dahinter. Die Farbe ist Schmuck und wird nicht vorgelesen.",
	props: {
		label: {
			description: "Die Wörter, die markiert werden.",
		},
		color: {
			description: "Welche Spectrum-Farbe der Marker hat.",
		},
		ownColor: {
			description: "Eine beliebige CSS-Farbe, die Vorrang hat.",
		},
		treatment: {
			description: "Ein Streifen über den Wörtern, die ganze Zeile gefüllt oder ein dicker Strich darunter.",
		},
		weight: {
			description: "Wie hoch der Streifen ist, als Anteil der Zeile. 1 ist die ganze Zeile.",
		},
	},
	presets: {
		default: "Standard",
		underline: "Unterstrichen",
		full: "Ganze Zeile",
		thin: "Schmaler Streifen",
		aColorOfYourOwn: "Eigene Farbe",
	},
	demo: {
		fromTheSlot: "aus dem Slot",
		fromTheStore: "aus dem Store",
	},
	slots: {
		default: "Die Wörter, wenn sie nicht als `label` übergeben werden.",
	},
};
