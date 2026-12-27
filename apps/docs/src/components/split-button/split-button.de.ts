// <split-button> in de. Keys follow split-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	demo: {
		acted: "Gespeichert",
		copy: "Kopie speichern",
		template: "Als Vorlage speichern",
		export: "Als PDF exportieren",
	},
	name: "Geteilte Schaltfläche",
	description:
		"Eine Schaltfläche für das Übliche, verbunden mit einer kleineren, die den Rest öffnet. Zwei Schaltflächen statt einer mit zwei Aufgaben: Die Hauptseite soll handeln, nicht eine Liste öffnen.",
	props: {
		label: {
			description: "Was die Hauptseite sagt — und tut.",
		},
		icon: {
			description: "Name eines Workflow-Symbols, vor den Worten der Hauptseite.",
		},
		variant: {
			description: "Farbe und Bedeutung, wie bei der Schaltfläche.",
		},
		treatment: {
			description: "Gefüllt oder umrandet, wie bei der Schaltfläche.",
		},
		size: {
			description: "Größe beider Hälften.",
		},
		side: {
			description: "An welchem Ende der Chevron sitzt.",
		},
		open: {
			description: "Ob die Liste zu sehen ist.",
		},
		disabled: {
			description: "Keine der beiden Hälften lässt sich drücken.",
		},
		actionDisabled: {
			description:
				"Die Hauptseite ist aus, die Liste bleibt offen — für Seiten, auf denen es standardmäßig nichts zu tun, aber viel zu wählen gibt.",
		},
		menuLabel: {
			description: "Wie die Chevron-Hälfte für Screenreader heißt.",
		},
	},
	presets: {
		default: "Standard",
		secondary: "Sekundär, umrandet",
		left: "Chevron links",
		actionOff: "Hauptseite aus",
		disabled: "Deaktiviert",
	},
	slots: {
		default: "Was der Chevron öffnet: ein Menü oder beliebiger Inhalt.",
	},
	events: {
		action: "Die Hauptseite wurde gedrückt.",
		select: "Eine Zeile der Liste wurde gewählt; die Liste schließt sich.",
		open: "Die Liste ging auf oder zu.",
	},
};
