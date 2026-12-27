// <pagination> in de. Keys follow pagination.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Seitennavigation",
	description:
		"Der Weg durch eine Liste, die nicht auf einen Bildschirm passt, in den drei Formen von Spectrum: Zurück und Weiter, ein Feld für die Seitenzahl oder eine Schaltfläche je Seite.",
	props: {
		variant: {
			description: "Welche der drei Formen gezeichnet wird.",
		},
		page: {
			description: "Die Seite, die gerade zu sehen ist, ab 1 gezählt.",
		},
		total: {
			description: "Wie viele Seiten es gibt.",
		},
		size: {
			description: "Größe der Schaltflächen.",
		},
		label: {
			description: "Wie das Ganze heißt, für Screenreader.",
		},
		siblings: {
			description:
				"Wie viele nummerierte Schaltflächen beidseits der aktuellen Seite gezeichnet werden, bevor eine Lücke kommt.",
		},
		previousLabel: {
			description: "Wie die Schaltfläche zur vorherigen Seite heißt.",
		},
		nextLabel: {
			description: "Wie die Schaltfläche zur nächsten Seite heißt.",
		},
		pageLabel: {
			description: "Wie das Seitenfeld heißt, für Screenreader.",
		},
		ofLabel: {
			description: "Das Wort zwischen Seitenzahl und Gesamtzahl.",
		},
		disabled: {
			description: "Abgeschaltet: nichts lässt sich drücken oder tippen.",
		},
	},
	presets: {
		default: "Standard",
		explicit: "Seitenzahl eingeben",
		numbered: "Eine Schaltfläche je Seite",
		fewPages: "Wenige Seiten",
		disabled: "Abgeschaltet",
	},
	events: {
		change: "Die Seite hat gewechselt.",
	},
};
