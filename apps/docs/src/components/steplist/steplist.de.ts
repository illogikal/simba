// <steplist> in de. Keys follow steplist.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Schrittliste",
	description:
		"Wie weit jemand durch etwas ist — eine Kasse, einen Assistenten, ein geteiltes Formular. Alles vor dem aktuellen Schritt gilt als erledigt, alles danach als noch offen.",
	props: {
		steps: {
			description:
				"Die Schritte: einer pro Zeile oder durch Kommas getrennt, mit `!` am Ende für einen Schritt, zu dem nicht gesprungen werden kann.",
		},
		at: {
			description: "Auf welchem Schritt der Nutzer ist, ab null gezählt.",
		},
		showLabels: {
			description: "Die Worte unter jeder Markierung. Aus bleiben sie für Screenreader und Tooltip erhalten.",
		},
		interactive: {
			description: "Zu den Schritten kann gesprungen werden; jede Markierung wird zur Schaltfläche.",
		},
		small: {
			description: "Kleinere Markierungen und engere Abstände, für eine Liste innerhalb von etwas anderem.",
		},
		tooltip: {
			description: "Die Worte des Schritts beim Überfahren, für eine Liste ohne Beschriftungen.",
		},
		label: {
			description: "Wofür die ganze Liste steht; wird als ihr Name vorgelesen.",
		},
	},
	presets: {
		default: "Standard",
		interactive: "Schritte zum Anspringen",
		markersOnly: "Nur Markierungen",
		small: "Klein",
	},
	events: {
		change: "Der Nutzer ist zu einem anderen Schritt gewechselt, mit Nummer und Worten.",
	},
};
