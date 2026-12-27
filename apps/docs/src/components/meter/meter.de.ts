// <meter> in de. Keys follow meter.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Messanzeige",
	description:
		"Ein Balken, der zeigt, wie viel von etwas übrig oder verbraucht ist — Speicher, Kontingent, Akku — in einer Farbe, die sagt, ob das in Ordnung ist.",
	props: {
		ownColor: {
			description:
				"Eine eigene Farbe der Seite für die Füllung statt der der Variante. Sagt die Farbe etwas aus, nimm besser eine Variante.",
		},
		label: {
			description: "Was gemessen wird. Ohne das ist es ein Balken, den niemand lesen kann.",
		},
		value: {
			description: "Wie weit der Balken gefüllt ist, zwischen Minimum und Maximum.",
		},
		min: {
			description: "Der Wert, bei dem der Balken leer ist.",
		},
		max: {
			description: "Der Wert, bei dem der Balken voll ist.",
		},
		variant: {
			description: "Was die Zahl bedeutet: nichts Bestimmtes, reichlich, knapp oder aufgebraucht.",
		},
		size: {
			description: "Wie dick der Balken ist.",
		},
		showValue: {
			description: "Den Stand am Ende der Beschriftungszeile anzeigen.",
		},
		valueLabel: {
			description: "Der Text für den Wert, wenn Prozent nicht das Richtige ist.",
		},
		sideLabel: {
			description: "Die Beschriftung neben den Balken statt darüber.",
		},
		fullWidth: {
			description: "Streckt den Balken über die gegebene Breite statt über Spectrums feste.",
		},
		staticWhite: {
			description: "Weiß, unabhängig vom Thema — für Bilder oder farbige Flächen.",
		},
	},
	presets: {
		ownColor: "Eine eigene Farbe",
		default: "Standard",
		gettingTight: "Wird knapp",
		full: "Aufgebraucht",
		plenty: "Reichlich",
		small: "Klein, Text daneben",
		acrossTheRow: "Über die ganze Breite",
	},
	slots: {
		default: "Der Text der Beschriftung, wenn nicht als `label` übergeben.",
	},
};
