// <search> in de. Keys follow search.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Suche",
	description:
		"Ein Feld mit Lupe und einem Kreuz zum Leeren. Es kann beim Tippen Vorschläge anbieten und bereits Gesuchtes als Chips behalten.",
	props: {
		ariaLabel: {
			description:
				"Wie das Feld heißt, wenn kein sichtbares Label da ist; wird als Name vorgelesen – etwa in einer Werkzeugleiste.",
		},
		clearable: {
			description: "Zeichnet das Kreuz, das die Suche leert.",
		},
		value: {
			description: "Was im Feld steht.",
		},
		placeholder: {
			description: "Die grauen Worte im leeren Feld.",
		},
		defaultValue: {
			description:
				"Worauf eine Suche ohne Eingabe zurückfällt; steht an der Stelle des Platzhalters, wenn es keinen gibt.",
		},
		label: {
			description: "Wofür das Feld da ist, darüber geschrieben.",
		},
		size: {
			description: "Größe des Feldes, seiner Lupe und seines Kreuzes.",
		},
		quiet: {
			description: "Kein Rahmen, bis überfahren oder fokussiert.",
		},
		disabled: {
			description: "Das Feld lässt sich weder lesen noch beschreiben.",
		},
		readOnly: {
			description: "Das Feld lässt sich lesen, aber nicht beschreiben.",
		},
		loading: {
			description: "Eine Suche läuft bereits: Das Kreuz ist bis zur Antwort ein Ladekreis.",
		},
		fullWidth: {
			description: "Das Feld nimmt die ganze verfügbare Breite ein.",
		},
		fullHeight: {
			description: "Höheres Feld mit größerer Lupe — für eine Suche, um die es auf der Seite geht.",
		},
		name: {
			description: "Unter welchem Namen ein Formular den Text sendet.",
		},
		inputType: {
			description: "Was das Feld annimmt: Ein Datumsfeld öffnet einen Kalender, ein Zahlenfeld eine Zifferntastatur.",
		},
		validation: {
			description: "Ob der Inhalt gültig, ungültig oder noch nicht bewertet ist.",
		},
		helpText: {
			description: "Die Worte unter dem Feld: was erwartet wird.",
		},
		errorText: {
			description: "Die Worte unter dem Feld, solange es ungültig ist — anstelle des Hilfetexts.",
		},
		tags: {
			description: "Bereits Gesuchtes als Chips im Feld: eines pro Zeile oder durch Kommas getrennt.",
		},
		tagsRemovable: {
			description: "Jeder Chip trägt ein Kreuz, das ihn entfernt.",
		},
		tagsReorderable: {
			description: "Die Chips lassen sich umsortieren — für Suchen, bei denen die Reihenfolge die Abfrage ist.",
		},
		collects: {
			description: "Eine gewählte Zeile wird zum Chip, statt das Feld zu füllen.",
		},
		suggestions: {
			description:
				"Wonach gesucht werden kann: eines pro Zeile oder durch Kommas getrennt. Tippen schränkt ein — gefunden wird überall im Wort, nicht nur am Anfang.",
		},
		external: {
			description:
				"Die Seite schränkt die Vorschläge selbst ein; sie kommen bereits gefiltert an und werden so gezeigt, wie sie kamen.",
		},
		suggestionsLoading: {
			description: "Die Vorschläge sind unterwegs: Die Liste sagt, dass sie wartet, statt dass es nichts gibt.",
		},
		open: {
			description: "Die Liste unter dem Feld ist offen.",
		},
		highlighted: {
			description: "Auf welcher Zeile der Liste die Tastatur steht.",
		},
		limit: {
			description: "Wie viele Zeilen höchstens auf einmal angeboten werden.",
		},
	},
	presets: {
		default: "Standard",
		suggestions: "Mit Vorschlägen",
		collecting: "Chips sammeln",
		loading: "Suche läuft",
		waiting: "Warten auf Vorschläge",
		quiet: "Dezent",
		fullHeight: "Volle Höhe",
		invalid: "Ungültig",
		disabled: "Deaktiviert",
	},
	events: {
		input: "Es wurde getippt, mit dem jetzigen Inhalt.",
		search: "Die Eingabetaste wurde ohne wählbare Zeile gedrückt: Der Text ist die Suche.",
		select: "Eine Zeile wurde aus der Liste übernommen.",
		clear: "Das Kreuz hat das Feld geleert.",
		tags: "Ein Chip kam hinzu, fiel weg oder wurde verschoben — mit der ganzen Reihe, wie sie jetzt ist.",
		open: "Die Liste ging auf oder zu.",
	},
	slots: {
		contextualHelp:
			"Eine ContextualHelp (das ⓘ) hinter der Beschriftung, außerhalb von ihr, damit ihre Schaltfläche nicht als Teil des Feldnamens vorgelesen wird.",
	},
};
