// <color-field> in de. Keys follow color-field.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Farbfeld",
	description:
		"Ein Textfeld mit einer Farbe darin und einem Farbfeld am Ende, das einen Wähler öffnet. Alles, was der Browser liest, wird angenommen — Hex, Name, rgb — und einheitlich zurückgegeben.",
	props: {
		clearable: {
			description: "Zeichnet das Kreuz, das das Feld leert.",
		},
		value: {
			description:
				"Die Farbe. Wird im gewählten Format geschrieben, sobald sie als Farbe gelesen wird und das Feld verlassen ist.",
		},
		label: {
			description: "Die Worte über dem Feld.",
		},
		placeholder: {
			description: "Der Platzhalter im Feld, bevor etwas getippt wurde.",
		},
		size: {
			description: "Wie groß das Feld ist.",
		},
		quiet: {
			description: "Zeichnet es mit einer Linie darunter statt mit einem Rahmen.",
		},
		sideLabel: {
			description: "Stellt die Beschriftung neben das Feld statt darüber.",
		},
		fullWidth: {
			description: "Lässt das Feld die ganze verfügbare Breite nehmen.",
		},
		disabled: {
			description: "Das Feld nimmt nichts an und wird von der Tastatur übersprungen.",
		},
		readOnly: {
			description: "Die Farbe lässt sich lesen und kopieren, aber nicht ändern.",
		},
		required: {
			description: "Muss ausgefüllt sein, bevor ein Formular gesendet wird.",
		},
		validation: {
			description: "Was die Seite zur Farbe sagt. Was keine Farbe ist, ist ohnehin falsch.",
		},
		helpText: {
			description: "Die Zeile unter dem Feld.",
		},
		errorText: {
			description: "Die Zeile unter dem Feld, wenn die Farbe falsch ist — anstelle der Hilfe.",
		},
		name: {
			description: "Wie das Feld heißt, wenn es mit einem Formular gesendet wird.",
		},
		colorSpace: {
			description: "In welchem Raum der Wähler arbeitet und der Wert geschrieben wird.",
		},
		format: {
			description: "Die Schreibweise der Farbe: hex, rgb, hsl oder oklch.",
		},
		alpha: {
			description: "Lässt die Farbe durchscheinend sein und gibt dem Wähler einen Alpha-Regler.",
		},
		spacePicker: {
			description: "Lässt den Farbraum im Wähler ändern.",
		},
		mode: {
			description: "Wofür das Feld da ist: eine ganze Farbe, nur ein Farbton oder nur eine Deckkraft.",
		},
		variables: {
			description:
				"Lässt eine CSS-Variable als Farbe zu: so belassen, wie sie geschrieben ist, und so gezeigt, wie sie sich auflöst.",
		},
		placeholderColor: {
			description: "Eine Farbe, die im Farbfleck erscheint, solange das Feld leer ist. Wird nie zurückgeschrieben.",
		},
		resolved: {
			description: "Was die Variable im Feld auf dieser Seite ergibt. Wird ermittelt, nicht gesetzt.",
		},
		chain: {
			description:
				"Die Variablen, über die die Variable im Feld aufgelöst wird, der Reihe nach. Wird ermittelt, nicht gesetzt.",
		},
		palette: {
			description: "Farben, die vor der Fläche angeboten werden — eine pro Zeile oder durch Kommas getrennt.",
		},
		open: {
			description: "Ob der Wähler offen ist.",
		},
		variant: {
			description: "Wie der Wähler den Farbton wählt: ein Regler unter dem Quadrat (area) oder ein Ring darum (wheel).",
		},
		eyedropper: {
			description:
				"Eine Schaltfläche im Wähler, die eine Farbe von irgendwo auf dem Bildschirm übernimmt. Nur dort gezeigt, wo der Browser das kann (Chrome und Edge).",
		},
		recent: {
			description: "Die hier gewählten Farben merken und erneut anbieten, die neueste zuerst. Nur im Speicher.",
		},
		recentColors: {
			description: "Die gemerkten Farben, die neueste zuerst. Eine Seite kann sie füllen, um sie mitzunehmen.",
		},
	},
	events: {
		change: "Die Farbe steht fest: fertig getippt oder ausgewählt.",
		input: "Die Farbe, während ein Regler noch bewegt oder noch getippt wird.",
		open: "Der Wähler ging auf oder zu.",
	},
	presets: {
		hue: "Nur Farbton",
		opacity: "Nur Deckkraft",
		default: "Standard",
		named: "Farbe als Name",
		palette: "Mit Farben zur Hand",
		alpha: "Durchscheinend",
		oklch: "In OKLCH",
		invalid: "Keine Farbe",
		sideLabel: "Beschriftung daneben",
		disabled: "Deaktiviert",
		wheel: "Ein Ring für den Farbton",
		recent: "Zuletzt verwendete Farben",
	},
};
