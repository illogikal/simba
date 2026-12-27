// <breadcrumbs> in de. Keys follow breadcrumbs.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Brotkrumen",
	description:
		"Der Pfad, wo eine Seite liegt: jede Stufe darüber und dann die Seite selbst. Er ist ein Navigationsbereich mit einer Liste von Krumen, und die Krumen sind seine Kinder.",
	props: {
		label: {
			description:
				"Der Name des Navigationsbereichs. Auf einer Seite mit mehreren Navigationen kann ein Screenreader sie sonst nicht auseinanderhalten.",
		},
		compact: {
			description: "Kleinere Schrift und engere Abstände, für einen Pfad in einem Bereich statt über der Seite.",
		},
		multiline: {
			description: "Lässt den Pfad umbrechen, mit der aktuellen Seite in einer eigenen Zeile.",
		},
		size: {
			description: "Größe des Textes im Pfad. Simbas eigene Ergänzung: Spectrum kennt nur eine Größe.",
		},
		separator: {
			description: "Was zwischen zwei Krumen steht. Simbas eigene Ergänzung; Spectrum zeichnet ein Winkelzeichen.",
		},
		overflow: {
			description:
				"Brotkrumen, die nicht passen, werden nach der ersten in ein Menü eingeklappt; der Anfang und die aktuelle Seite bleiben, und ein eingeklappter Eintrag führt zu seinem Link.",
		},
		moreLabel: {
			description: "Wie die Schaltfläche für die eingeklappten Einträge heißt.",
		},
	},
	presets: {
		default: "Standard",
		compact: "Kompakt",
		multiline: "Mehrzeilig",
		large: "Groß",
		slash: "Schrägstriche",
		overflow: "In ein Menü eingeklappt",
	},
	demo: {
		home: "Start",
		reports: "Berichte",
		year: "2026",
		quarter: "Q3",
	},
	slots: {
		default: "Die Krumen als `<BreadcrumbItem>`-Kinder. Die letzte mit `current` markieren.",
	},
};
