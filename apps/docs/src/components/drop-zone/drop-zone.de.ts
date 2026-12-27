// <drop-zone> in de. Keys follow drop-zone.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Ablegefeld",
	description:
		"Die gestrichelte Fläche, auf die eine Datei gezogen wird, mit einem Link dahinter für alle, die lieber eine aussuchen.",
	props: {
		illustration: {
			description: "Welche Zeichnung über dem Text steht. Mit „none“ kommt eine eigene in den Illustrations-Slot.",
		},
		heading: {
			description: "Die Zeile in der Mitte, die sagt, was abgelegt werden kann.",
		},
		description: {
			description: "Die Zeile darunter, in der der Link zum Aussuchen steht.",
		},
		accept: {
			description: "Welche Dateien die Auswahl anbietet, so wie das Dateifeld es nimmt.",
		},
		multiple: {
			description: "Mehr als eine Datei kann abgelegt oder ausgesucht werden.",
		},
		disabled: {
			description: "Das Feld nimmt nichts an und wird von der Tastatur übersprungen.",
		},
		dragged: {
			description: "Etwas ist über dem Feld. Das Tag setzt dies, wenn ein Zug ankommt und geht.",
		},
		files: {
			description: "Die Dateien im Bereich. Eine Seite kann ihn damit schon gefüllt starten lassen.",
		},
		maxFiles: {
			description: "Wie viele Dateien er gleichzeitig hält, wenn er mehrere nimmt. 0 heißt unbegrenzt.",
		},
		demo: {
			description: "Welche Dateien diese Vorschau hineinlegt. Der Bereich selbst hält das Abgelegte.",
		},
		preview: {
			description:
				"Ein Bild, das statt der Meldung erscheint: ein gerade abgelegtes Foto oder eines, das die Seite schon hat.",
		},
		previewLabel: {
			description:
				"Was jemandem gesagt wird, der das Bild nicht sehen kann. Leer ist das Bild Schmuck, und der Dateiname spricht für es.",
		},
		clearable: {
			description: "Zeigt eine Schaltfläche, mit der die abgelegte Datei wieder herauskommt.",
		},
		clearLabel: {
			description: "Wie diese Schaltfläche heißt, für wen sie nicht sehen kann.",
		},
		moreLabel: {
			description: "Wie der Link zum Hinzufügen weiterer Dateien heißt, bei einem Bereich für mehrere.",
		},
		refusedCount: {
			description: "Wie viele des letzten Ablegens abgewiesen wurden, weil sie nicht zu den erlaubten Arten passten.",
		},
		refusedText: {
			description: "Was das Feld sagt, wenn etwas abgelegt wurde, das es nicht nimmt.",
		},
		refusedFull: {
			description: "Das Abgewiesene wurde nur abgewiesen, weil der Bereich voll ist.",
		},
		fullText: {
			description: "Was er sagt, wenn er voll ist, statt dass die Datei die falsche Art hat.",
		},
	},
	presets: {
		default: "Standard",
		dragged: "Während eine Datei darüber ist",
		images: "Nur Bilder",
		disabled: "Deaktiviert",
		picture: "Ein abgelegtes Foto",
		filled: "Dateien angenommen",
		gallery: "Mehrere Bilder",
		mixed: "Bilder und Dokumente",
		refused: "Etwas, das es nicht nimmt",
	},
	slots: {
		default: "Die Worte auf dem Link, der eine Datei aussucht.",
		illustration: "Das Bild über den Worten.",
	},
	events: {
		change:
			"Dateien sind angekommen, abgelegt oder ausgesucht. Das Detail trägt sie, ihre Anzahl und den Namen der ersten.",
		refuse: "Es wurden Dateien abgelegt, die die erlaubten Arten nicht abdecken. Das Detail trägt sie und ihre Anzahl.",
		clear: "Die abgelegte Datei wurde wieder herausgenommen.",
	},
};
