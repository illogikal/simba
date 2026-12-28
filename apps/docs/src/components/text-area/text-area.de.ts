// <text-area> in de. Keys follow text-area.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Textbereich",
	description:
		"Mehrere Zeilen Text, mit dem Namen darüber oder daneben und der Hilfe darunter. Er lässt sich größer ziehen oder wächst mit dem Text mit, wobei er sich nach jedem Tastendruck selbst vermisst.",
	props: {
		clearable: {
			description: "Zeichnet in der oberen Ecke ein Kreuz, das das Feld leert. Standardmäßig aus.",
		},
		label: {
			description: "Der Name des Bereichs, der mit vorgelesen wird.",
		},
		placeholder: {
			description: "Graue Wörter im leeren Bereich. Sie verschwinden, sobald getippt wird.",
		},
		value: {
			description: "Was im Bereich steht.",
		},
		size: {
			description: "Größe des Bereichs.",
		},
		rows: {
			description: "Mit wie vielen Zeilen er anfangs gezeichnet wird. 0 überlässt es Spectrums kleinster Höhe.",
		},
		grows: {
			description: "Er wächst mit dem Text, statt in fester Höhe zu scrollen.",
		},
		resize: {
			description:
				"In welche Richtung er größer gezogen werden darf. Ein mitwachsender und ein leiser Bereich werden nie gezogen.",
		},
		quiet: {
			description: "Zeichnet ihn als einzelne Linie statt als Kasten.",
		},
		sideLabel: {
			description: "Setzt den Namen neben den Bereich statt darüber.",
		},
		fullWidth: {
			description: "Nimmt die ganze verfügbare Breite ein.",
		},
		validation: {
			description: "Ob der Inhalt geprüft wurde und wie es ausging.",
		},
		helpText: {
			description: "Worte unter dem Bereich, die sagen, was erwartet wird.",
		},
		errorText: {
			description: "Worte unter dem Bereich, solange der Inhalt falsch ist, anstelle der Hilfe.",
		},
		maxLength: {
			description: "Die meisten Zeichen, die er annimmt. 0 heißt kein Limit.",
		},
		showCount: {
			description: "Zeigt am Ende der Namenszeile, wie viel vom Limit übrig ist.",
		},
		required: {
			description: "Kennzeichnet ihn als Pflichtfeld.",
		},
		readOnly: {
			description: "Zeigt den Inhalt, nimmt aber keine Eingabe an.",
		},
		disabled: {
			description: "Graut ihn aus und nimmt keine Eingabe an.",
		},
		name: {
			description: "Unter welchem Namen ein Formular ihn sendet.",
		},
	},
	presets: {
		default: "Standard",
		counted: "Mit Zähler",
		grows: "Wächst mit dem Text",
		invalid: "Geprüft und falsch",
		quiet: "Leise",
		fixed: "Feste Höhe",
		readOnly: "Nur lesen",
		disabled: "Deaktiviert",
	},
	events: {
		input: "Bei jedem Tastendruck, mit dem jetzigen Inhalt.",
		change: "Wenn das Tippen endet, mit dem Inhalt des Bereichs.",
	},
	slots: {
		contextualHelp:
			"Eine ContextualHelp (das ⓘ) hinter der Beschriftung, außerhalb von ihr, damit ihre Schaltfläche nicht als Teil des Feldnamens vorgelesen wird.",
	},
};
