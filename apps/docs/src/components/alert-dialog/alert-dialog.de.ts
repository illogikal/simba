// <alert-dialog> in de. Keys follow alert-dialog.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Warndialog",
	description:
		"Eine Frage oder Warnung, auf die die Seite wartet, etwa „3 Dateien löschen?“, mit ein paar Worten dazu und bis zu drei Schaltflächen. Escape bricht ab; ein Klick auf die abgedunkelte Seite bewirkt nichts. Im Code fragt confirm() und wartet auf die Antwort.",
	props: {
		variant: {
			description:
				"Spectrums Art: Bestätigung (eine Akzent-Schaltfläche), Information, Warnung und Fehler (eine Kontur-Schaltfläche; Warnung und Fehler mit Zeichen) oder destruktiv (eine rote Schaltfläche, und der Fokus beginnt auf Abbrechen).",
		},
		heading: {
			description: "Die Frage, die den Dialog für Screenreader benennt.",
		},
		content: {
			description: "Der Text unter der Überschrift, der ihn für Screenreader beschreibt. Kinder ersetzen ihn.",
		},
		primaryLabel: {
			description: "Die Antwort, um die der Dialog bittet: zuletzt und am deutlichsten.",
		},
		secondaryLabel: {
			description: "Eine zweite Antwort vor der Hauptantwort. Leer heißt keine.",
		},
		cancelLabel: {
			description: "Der Ausweg ohne Antwort, zuerst. Leer heißt keiner.",
		},
		dismissOnEscape: {
			description: "Escape bricht ab. Aus für einen, der mit einer Schaltfläche beantwortet werden muss.",
		},
		open: {
			description: "Ob er angezeigt wird. Jede Schaltfläche schließt ihn.",
		},
	},
	presets: {
		default: "Bestätigung",
		information: "Information",
		warning: "Warnung",
		error: "Fehler",
		destructive: "Destruktiv",
	},
	events: {
		primary: "Die Hauptschaltfläche wurde gedrückt.",
		secondary: "Die zweite Schaltfläche wurde gedrückt.",
		cancel: "Abbrechen oder Escape wurde gedrückt.",
		close: "Er ging zu; answer im detail ist primary, secondary oder cancel.",
	},
	slots: {
		default: "Der Text unter der Überschrift, anstelle von content.",
	},
	demo: {
		open: "Dialog öffnen",
		ask: "Mit confirm() fragen",
		answer: "Die Antwort:",
	},
};
