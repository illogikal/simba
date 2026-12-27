// <action-bar> in de. Keys follow action-bar.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Aktionsleiste",
	description:
		"Die Leiste, die erscheint, sobald etwas ausgewählt ist: Sie nennt die Anzahl und bietet an, was damit geschehen kann. Die Aktionen sind ihre Kinder, meist eine Aktionsgruppe.",
	props: {
		open: {
			description: "Fährt die Leiste ein. Geschlossen hat sie keine Höhe und nichts darin ist erreichbar.",
		},
		selection: {
			description: "Was ausgewählt ist, in Worten: „2 ausgewählt“. Die App zählt, die Leiste zeigt.",
		},
		label: {
			description:
				"Der zugängliche Name der Leiste. Ohne ihn wird der Auswahltext verwendet, der sich mit der Anzahl ändert.",
		},
		closeLabel: {
			description: "Der zugängliche Name der Schließen-Schaltfläche.",
		},
		emphasized: {
			description: "Eine dunklere Leiste, wenn sie über dem Inhalt liegt statt darunter.",
		},
		sticky: {
			description: "Haftet beim Scrollen am unteren Rand ihres Behälters.",
		},
		fixed: {
			description: "Fixiert die Leiste am Ansichtsfenster statt am Behälter.",
		},
		flexible: {
			description: "Füllt die verfügbare Breite, statt die eigene Höchstbreite zu halten.",
		},
	},
	presets: {
		default: "Standard",
		emphasized: "Hervorgehoben",
		flexible: "Flexibel",
		closed: "Geschlossen",
	},
	demo: {
		edit: "Bearbeiten",
		copy: "Duplizieren",
		delete: "Löschen",
	},
	slots: {
		default: "Was mit der Auswahl geschehen kann, meist eine `<ActionGroup>`.",
	},
	events: {
		close: "Die Schließen-Schaltfläche wurde gedrückt. Heben Sie die Auswahl auf — die Leiste tut es nicht.",
	},
};
