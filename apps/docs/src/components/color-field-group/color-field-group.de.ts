// <color-field-group> in de. Keys follow color-field-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Farbfeldgruppe",
	description:
		"Eine Liste von Farben, je ein Feld pro Zeile, die ergänzt, gekürzt und umsortiert werden kann. Der Wert ist dieselbe kommagetrennte Liste, die auch eine Farbfeldergruppe nimmt.",
	props: {
		colors: {
			description: "Die Farben, eine pro Zeile oder durch Kommas getrennt.",
		},
		label: {
			description: "Die Worte über der ganzen Gruppe.",
		},
		addLabel: {
			description: "Was auf der Schaltfläche am Ende steht.",
		},
		helpText: {
			description: "Was die Seite darunter sagt.",
		},
		size: {
			description: "Wie groß die Zeilen sind.",
		},
		compact: {
			description: "Eine Zeile mit nur Farbfleck und Text, für lange Listen.",
		},
		colorSpace: {
			description: "Der Farbraum, in dem die Zeilen arbeiten.",
		},
		format: {
			description: "Wie jede Farbe zurückgeschrieben wird.",
		},
		alpha: {
			description: "Lässt die Farben durchscheinend sein.",
		},
		spacePicker: {
			description: "Lässt den Farbraum in jedem Wähler ändern.",
		},
		variables: {
			description: "Lässt eine Zeile eine CSS-Variable statt einer eigenen Farbe halten.",
		},
		maxColors: {
			description: "Wie viele Zeilen es geben darf. Null heißt unbegrenzt.",
		},
		disabled: {
			description: "Legt die ganze Gruppe still.",
		},
		readOnly: {
			description: "Zeigt die Farben, ohne Änderungen zuzulassen.",
		},
		dragging: {
			description: "Welche Zeile gezogen wird. Wird ermittelt, nicht gesetzt.",
		},
		dropAt: {
			description: "Wo diese Zeile landen würde. Wird ermittelt, nicht gesetzt.",
		},
	},
	events: {
		change: "Eine Farbe hat sich geändert, eine Zeile kam hinzu oder fiel weg, oder die Reihenfolge hat sich geändert.",
	},
	presets: {
		default: "Standard",
		compact: "Kompakt",
		empty: "Leer",
		max: "Bis zu einem Limit",
		variables: "Aus dem Thema",
		helpText: "Mit Hilfetext",
		readOnly: "Nur lesen",
		disabled: "Deaktiviert",
	},
};
