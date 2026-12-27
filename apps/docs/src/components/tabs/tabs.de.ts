// <tabs> in de. Keys follow tabs.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Reiter",
	description:
		"Eine Leiste mit den Namen der Bereiche einer Sache, von denen einer offen ist und eine Linie darunter hat.",
	props: {
		selected: {
			description: "Welcher Reiter offen ist, über seinen Schlüssel. Leer öffnet den ersten, der sich öffnen lässt.",
		},
		orientation: {
			description:
				"In welche Richtung die Leiste läuft und auf welcher Seite die Linie sitzt. Überlauf legt die Reiter in eine Auswahl, für wenig Platz.",
		},
		size: {
			description: "Größe der Namen in der Leiste.",
		},
		quiet: {
			description: "Ohne Hintergrund und ohne Trennlinie, für Reiter in etwas, das schon Kanten hat.",
		},
		compact: {
			description: "Enger, für eine Leiste in einem Bereich oder einer Werkzeugleiste.",
		},
		emphasized: {
			description: "Die Akzentfarbe auf der Linie und dem offenen Reiter, für die Hauptnavigation einer Seite.",
		},
		label: {
			description: "Wofür die Leiste da ist, für wen ihr allein begegnet.",
		},
		followFocus: {
			description:
				"Mit dem Pfeil auf einen Reiter zu gehen, öffnet ihn. Aus bewegt sich nur der Fokus, was richtig ist, wenn das Öffnen eines Bereichs etwas kostet.",
		},
	},
	presets: {
		overflow: "Überlauf",
		default: "Standard",
		emphasized: "Betont",
		quiet: "Ruhig",
		vertical: "An der Seite",
		compact: "Kompakt",
	},
	slots: {
		default: "Die Reiter.",
	},
	events: {
		change: "Ein anderer Reiter wurde geöffnet. Das Detail trägt seinen Schlüssel.",
	},
	demo: {
		overview: "Überblick",
		usage: "Nutzung",
		billing: "Abrechnung",
	},
};
