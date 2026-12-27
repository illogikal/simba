// <radio> in de. Keys follow radio.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Optionsfeldgruppe",
	description:
		"Ein Satz Optionsfelder: eine Frage, eine Antwort. Die Gruppe hält den Wert und gibt jedem Feld dieselbe Größe und Darstellung.",
	props: {
		label: {
			description: "Was der Satz als Ganzes fragt. Wird als Name der Gruppe vorgelesen.",
		},
		value: {
			description: "Der Wert des gewählten Feldes.",
		},
		horizontal: {
			description: "Die Felder nebeneinander statt untereinander.",
		},
		size: {
			description: "Größe der Felder und ihrer Worte.",
		},
		emphasized: {
			description: "Der betonte Punkt, den Spectrum bei gewichtigen Entscheidungen verwendet.",
		},
		validation: {
			description:
				"Ob die Seite die Antwort für gut oder schlecht erklärt. Zeichnet den Ring und sagt es dem Screenreader.",
		},
		readOnly: {
			description:
				"Sichtbar, vorgelesen und nicht änderbar. Anders als deaktiviert bleibt es in der Tabulatorreihenfolge.",
		},
		disabled: {
			description: "Kann nicht beantwortet werden.",
		},
		required: {
			description: "Kennzeichnet die Frage als zu beantwortende.",
		},
		name: {
			description:
				"Der Name, unter dem jedes Feld in einem Formular gesendet wird. Leer gelassen, erfindet die Gruppe einen.",
		},
		sideLabel: {
			description: "Die Beschriftung neben den Feldern statt darüber.",
		},
		helpText: {
			description: "Die Worte unter dem Satz: was erwartet wird.",
		},
		errorText: {
			description: "Die Worte unter dem Satz, solange er ungültig ist, anstelle des Hilfetexts.",
		},
	},
	presets: {
		default: "Standard",
		horizontal: "Nebeneinander",
		emphasized: "Betont",
		invalid: "Ungültig",
		readOnly: "Schreibgeschützt",
	},
	slots: {
		default: "Die Felder: Radio, jedes mit eigener Beschriftung und eigenem Wert.",
	},
	events: {
		change: "Ein Feld wurde gewählt, mit seinem Wert.",
	},
	demo: {
		email: "Per E-Mail",
		text: "Per SMS",
		none: "Gar nicht",
	},
};
