// <text-field> in de. Keys follow text-field.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Textfeld",
	description:
		"Eine Zeile Text, mit dem Namen darüber oder daneben und der Hilfe darunter. Das Feld sagt, welche Art von Text es annimmt, und das bestimmt die Tastatur auf dem Handy und was der Browser ausfüllen darf.",
	props: {
		clearable: {
			description: "Zeichnet am Ende des Feldes ein Kreuz, das es leert.",
		},
		clearLabel: {
			description: 'Wie dieses Kreuz heißt, für Lesende, die es nicht sehen. Leer heißt es "Clear the writing".',
		},
		label: {
			description: "Der Name des Feldes, der mit vorgelesen wird.",
		},
		ariaLabel: {
			description:
				"Wie das Feld heißt, wenn es keine Beschriftung zeigt: wird vorgelesen, nie angezeigt. Ohne sie hört ein Screenreader „Textfeld“.",
		},
		placeholder: {
			description:
				"Graue Wörter im leeren Feld. Sie verschwinden, sobald getippt wird; was weiter gebraucht wird, gehört in den Namen oder die Hilfe.",
		},
		value: {
			description: "Was im Feld steht.",
		},
		type: {
			description: "Welche Art von Text es annimmt.",
		},
		size: {
			description: "Größe des Feldes.",
		},
		quiet: {
			description: "Zeichnet es als einzelne Linie statt als Kasten.",
		},
		sideLabel: {
			description: "Setzt den Namen neben das Feld statt darüber.",
		},
		fullWidth: {
			description: "Nimmt die ganze verfügbare Breite ein.",
		},
		validation: {
			description: "Ob der Inhalt geprüft wurde und wie es ausging.",
		},
		helpText: {
			description: "Worte unter dem Feld, die sagen, was erwartet wird.",
		},
		errorText: {
			description: "Worte unter dem Feld, solange der Inhalt falsch ist, anstelle der Hilfe.",
		},
		maxLength: {
			description: "Die meisten Zeichen, die es annimmt. 0 heißt kein Limit.",
		},
		showCount: {
			description: "Zeigt am Ende der Namenszeile, wie viel vom Limit übrig ist.",
		},
		required: {
			description: "Kennzeichnet es als Pflichtfeld.",
		},
		readOnly: {
			description: "Zeigt den Inhalt, nimmt aber keine Eingabe an.",
		},
		disabled: {
			description: "Graut es aus und nimmt keine Eingabe an.",
		},
		name: {
			description: "Unter welchem Namen ein Formular es sendet.",
		},
		autoComplete: {
			description: "Was der Browser hier ausfüllen darf.",
		},
		pattern: {
			description: "Das Muster, gegen das ein Formular die Eingabe prüft.",
		},
	},
	presets: {
		default: "Standard",
		help: "Mit Zähler und Hilfe",
		invalid: "Geprüft und falsch",
		valid: "Geprüft und richtig",
		quiet: "Leise",
		sideLabel: "Name daneben",
		readOnly: "Nur lesen",
		disabled: "Deaktiviert",
	},
	events: {
		input: "Bei jedem Tastendruck, mit dem jetzigen Inhalt.",
		change: "Wenn das Tippen endet, mit dem Inhalt des Feldes.",
	},
	slots: {
		contextualHelp:
			"Eine ContextualHelp (das ⓘ) hinter der Beschriftung, außerhalb von ihr, damit ihre Schaltfläche nicht als Teil des Feldnamens vorgelesen wird.",
	},
};
