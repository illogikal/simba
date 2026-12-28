// <combo-box> in de. Keys follow combo-box.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Kombinationsfeld",
	description:
		"Ein Textfeld mit einer Liste darunter – zum Auswählen aus vielen, wenn Tippen schneller ist als Blättern.",
	props: {
		name: {
			description: "Der Feldname im Formular, damit ein einfaches Absenden den Wert mitschickt.",
		},
		autoComplete: {
			description: "Das Autofill-Token, damit der Browser einen gespeicherten Wert einsetzen kann.",
		},
		sideLabel: {
			description: "Die Beschriftung neben dem Feld statt darüber.",
		},
		options: {
			placeholder: "gb=Vereinigtes Königreich, fr=Frankreich, de=Deutschland!",
			description:
				"Die Zeilen, durch Kommas getrennt oder je eine pro Zeile. Eine Zeile kann einen eigenen Wert tragen und endet auf !, wenn sie nicht wählbar ist.",
		},
		value: {
			description: "Der ausgewählte Wert.",
		},
		text: {
			description: "Was im Feld steht – und erst mit der Auswahl auch das Gewählte ist.",
		},
		label: {
			placeholder: "Land",
			description: "Wofür das Feld da ist.",
		},
		placeholder: {
			placeholder: "Zum Suchen tippen",
			description: "Was im leeren Feld steht.",
		},
		filter: {
			description: "Wie sich die Liste beim Tippen verengt.",
		},
		size: {
			description: "Größe des Feldes.",
		},
		quiet: {
			description: "Lässt den Rahmen bis auf eine Linie darunter weg.",
		},
		loading: {
			description: "Zeigt, dass die Zeilen unterwegs sind.",
		},
		disabled: {
			description: "Das Feld lässt sich nicht benutzen und wird von der Tastatur übersprungen.",
		},
		readOnly: {
			description: "Das Feld lässt sich lesen und kopieren, aber nicht ändern.",
		},
		open: {
			description: "Die Liste ist offen.",
		},
		active: {
			description: "Auf welcher Zeile die Pfeiltasten stehen.",
		},
		validation: {
			description: "Ob der Inhalt geprüft wurde – und wie es ausging.",
		},
		fullWidth: {
			description: "Füllt die Spalte, in der das Feld steht, statt seiner eigenen Breite.",
		},
		multiple: {
			description:
				"Mehreres auswählen. Die Liste bleibt offen, während Zeilen angehakt werden, und das Feld sagt, wie viele es sind.",
		},
		values: {
			placeholder: "fr,jp",
			description: "Alles Ausgewählte, als Liste von Werten mit Kommas.",
		},
		selectedWord: {
			description: "Das Wort hinter der Zahl, sobald mehrere Zeilen gewählt sind („3 ausgewählt“).",
		},
		helpText: {
			description: "Der Text darunter, für das, was die Beschriftung allein nicht sagt.",
		},
		errorText: {
			description: "Was dort stattdessen steht, solange der Wert ungültig ist.",
		},
		optionIcon: {
			description:
				"Ein Icon für jede Zeile, vor ihrer Beschriftung: der Icon-Name, in dem {value} für den Wert der Zeile steht. {value} allein, wenn die Werte Icon-Namen sind; flags:{value} für Länder nach Code. Das Feld zeigt dann auch das Icon der gewählten Zeile.",
		},
		icon: {
			description:
				"Ein Icon-Name, im Feld vor dem Text gezeichnet, wie ein Suchfeld seine Lupe zeichnet: was das Feld enthält, auf einen Blick. Es wird nicht vorgelesen.",
		},
	},
	presets: {
		sideLabel: "Beschriftung daneben",
		default: "Standard",
		starts: "Nach Wortanfang",
		quiet: "Leise",
		loading: "Lädt",
		invalid: "Falsch",
		valid: "Geprüft und richtig",
		multiple: "Mehrere auf einmal",
		withIcon: "Mit Icon im Feld",
		rowIcons: "Eine Flagge in jeder Zeile",
	},
	events: {
		input: "Im Feld wurde getippt. Das Detail trägt den Text.",
		change: "Eine Zeile wurde gewählt. Das Detail trägt Wert, Beschriftung und Text.",
		open: "Die Liste hat sich geöffnet oder geschlossen.",
	},
	slots: {
		contextualHelp:
			"Eine ContextualHelp (das ⓘ) hinter der Beschriftung, außerhalb von ihr, damit ihre Schaltfläche nicht als Teil des Feldnamens vorgelesen wird.",
	},
};
