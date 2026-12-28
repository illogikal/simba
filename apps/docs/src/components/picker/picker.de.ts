// <picker> in de. Keys follow picker.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Auswahl",
	description:
		"Eine Schaltfläche, die zeigt, was gewählt ist, und eine Liste des Übrigen öffnet — ein Select mit Spectrums Zeilen und Zeichen. Als Feld oder als Auswahlschaltfläche, mit einer Antwort oder mehreren.",
	props: {
		options: {
			description:
				"Die Zeilen zur Auswahl: eine pro Zeile oder durch Kommas getrennt, `value=Label`, wenn der Wert von den Worten abweicht, mit `!` am Ende für eine nicht wählbare Zeile.",
		},
		value: {
			description: "Der Wert der gewählten Zeile, in der einfachen Form.",
		},
		values: {
			description:
				"Die Werte der gewählten Zeilen, durch Kommas getrennt, in der Mehrfachform. `value` bleibt unberührt, sodass eine Seite zwischen beiden Formen wechseln kann.",
		},
		multiple: {
			description: "Mehrere Zeilen können gewählt werden. Die Liste bleibt dabei offen.",
		},
		selectedWord: {
			description:
				'Das Wort nach der Anzahl, sobald mehr als eine Zeile gewählt ist: "3 ausgewählt", "3 Gerichte". Eine einzelne Zeile zeigt stattdessen ihre eigenen Worte.',
		},
		allSelector: {
			description:
				'Eine Zeile über den anderen, die alle meint — das "kein Filter" eines Filters. Sie zu wählen, hebt die anderen auf.',
		},
		allSelectorText: {
			description: "Was diese Zeile sagt, und was die Schaltfläche zeigt, solange nichts anderes gewählt ist.",
		},
		label: {
			description: "Wie die Auswahl heißt, über der Schaltfläche oder daneben.",
		},
		placeholder: {
			description: "Was die Schaltfläche zeigt, wenn nichts gewählt ist und es keine Alle-Zeile gibt.",
		},
		size: {
			description: "Größe der Schaltfläche und ihrer Zeilen.",
		},
		asButton: {
			description:
				"Als Spectrums Auswahlschaltfläche mit dieser Liste darunter gezeichnet, statt als eigenes Feld — die Form für eine Symbolleiste oder das Ende eines fremden Feldes.",
		},
		buttonRounded: {
			description: "Die Schaltflächenform mit Rundungen ringsum, an nichts angesetzt.",
		},
		direction: {
			description: "An welcher Kante eines Feldes die Schaltflächenform sitzt.",
		},
		iconOnly: {
			description: "Die Schaltflächenform ganz ohne Worte, nur mit dem Zeichen.",
		},
		icon: {
			description:
				"Das Zeichen in der Schaltfläche. Leer ist der Chevron jeder Auswahl; jeder andere Wert ist der Name eines Workflow-Symbols.",
		},
		fullWidth: {
			description: "So breit wie das, was sie umgibt.",
		},
		sideLabel: {
			description: "Die Beschriftung neben der Schaltfläche statt darüber.",
		},
		quiet: {
			description: "Kein Rahmen und kein Hintergrund, bis der Zeiger darauf liegt.",
		},
		loading: {
			description:
				"Die Zeilen sind unterwegs: ein Spinner statt des Chevrons, und die Liste öffnet erst, wenn sie da sind.",
		},
		open: {
			description: "Ob die Liste zu sehen ist.",
		},
		disabled: {
			description: "Kann nicht geöffnet oder gewählt werden.",
		},
		readOnly: {
			description: "Zeigt das Gewählte und öffnet nicht.",
		},
		validation: {
			description:
				"Ob die Seite die Antwort für gut oder schlecht erklärt. Zeichnet Spectrums Zeichen und sagt es dem Screenreader.",
		},
		helpText: {
			description: "Die Worte unter dem Feld: was erwartet wird.",
		},
		errorText: {
			description: "Die Worte unter dem Feld, solange es ungültig ist, anstelle des Hilfetexts.",
		},
	},
	presets: {
		default: "Standard",
		picked: "Etwas gewählt",
		multiple: "Mehrere zugleich",
		allSelector: "Mit Alle-Zeile",
		asButton: "Als Auswahlschaltfläche",
		iconOnly: "Nur das Zeichen",
		loading: "Zeilen unterwegs",
		quiet: "Leise",
		invalid: "Ungültig",
	},
	events: {
		change:
			"Eine Zeile wurde gewählt, mit dem Wert, allen gewählten Werten und den Worten, die die Schaltfläche nun zeigt.",
		open: "Die Liste ging auf oder zu.",
	},
	slots: {
		contextualHelp:
			"Eine ContextualHelp (das ⓘ) hinter der Beschriftung, außerhalb von ihr, damit ihre Schaltfläche nicht als Teil des Feldnamens vorgelesen wird.",
	},
};
