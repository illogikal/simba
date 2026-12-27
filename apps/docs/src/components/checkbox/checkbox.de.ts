// <checkbox> in de. Keys follow checkbox.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Kontrollkästchen",
	description:
		"Ein Kästchen, das an, aus oder weder noch ist. Die Worte daneben gehören dazu: ein Klick darauf setzt das Häkchen.",
	props: {
		label: {
			description: "Die Worte neben dem Kästchen.",
		},
		hideLabel: {
			description:
				"Die Beschriftung wird vorgelesen, aber nicht gezeichnet — für ein Kästchen, dessen Sinn sich aus seinem Platz ergibt, etwa am Kopf einer Tabellenspalte.",
		},
		size: {
			description: "Größe des Kästchens und seiner Worte.",
		},
		checked: {
			description: "Das Kästchen ist angehakt.",
		},
		indeterminate: {
			description:
				"Weder an noch aus: der Strich, den ein übergeordnetes Kästchen trägt, wenn nur einige darunter angehakt sind.",
		},
		emphasized: {
			description: "Das akzentuierte Häkchen, wenn die Wahl Gewicht hat.",
		},
		readOnly: {
			description:
				"Sichtbar und vorgelesen, aber nicht zu ändern. Anders als deaktiviert bleibt es in der Tabulatorreihenfolge.",
		},
		disabled: {
			description: "Das Kästchen lässt sich nicht anhaken und wird von der Tastatur übersprungen.",
		},
		name: {
			description: "Der Name, unter dem ein Formular es senden würde.",
		},
		value: {
			description: "Der Wert, den ein Formular senden würde, wenn es angehakt ist.",
		},
		validation: {
			description: "Ob der Inhalt geprüft wurde – und wie es ausging.",
		},
		fullWidth: {
			description: "Füllt die Spalte, in der das Feld steht, statt seiner eigenen Breite.",
		},
		helpText: {
			description: "Der Text darunter, für das, was die Beschriftung allein nicht sagt.",
		},
		errorText: {
			description: "Was dort stattdessen steht, solange der Wert ungültig ist.",
		},
	},
	presets: {
		default: "Standard",
		checked: "Angehakt",
		indeterminate: "Halb angehakt",
		disabled: "Deaktiviert",
		valid: "Geprüft und richtig",
		invalid: "Geprüft und falsch",
	},
};
