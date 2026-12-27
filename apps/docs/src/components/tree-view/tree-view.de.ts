// <tree-view> in de. Keys follow tree-view.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Baumansicht",
	description:
		"Ordner und ihr Inhalt, eine Zeile je Eintrag, die sich an Ort und Stelle öffnen und schließen: die Seitenleiste eines Dateibrowsers, ein Ebenenbereich, ein Inhaltsverzeichnis. Ein Tabstopp; die Pfeiltasten gehen durch die Zeilen, rechts und links öffnen und schließen.",
	props: {
		items: {
			description:
				"Die Zeilen, jede mit label und vielleicht value, icon, thumbnail, disabled und children. Eine oberste Zeile mit heading ist ein Abschnittstitel.",
		},
		size: {
			description: "Größe der Zeilen.",
		},
		variant: {
			description: "Zeilen von Rand zu Rand, als einzelne Kacheln oder mit Miniatur vor der Beschriftung.",
		},
		quiet: {
			description: "Kein Hintergrund auf den Zeilen, bis sie überfahren oder ausgewählt werden.",
		},
		selection: {
			description: "Keine, eine Zeile auf einmal oder mehrere.",
		},
		selected: {
			description: "Die Schlüssel der ausgewählten Zeilen.",
		},
		expanded: {
			description: "Die Schlüssel der offenen Ordner.",
		},
		label: {
			description: "Wie der Baum für Screenreader heißt.",
		},
	},
	presets: {
		default: "Standard",
		quiet: "Dezent",
		detached: "Abgesetzt",
		thumbnail: "Miniaturen",
		multiple: "Mehrere ausgewählt",
		small: "Klein",
		large: "Groß",
	},
	events: {
		select: "Eine Zeile wurde ausgewählt; detail enthält ihren Schlüssel und die nun ausgewählten.",
		toggle: "Ein Ordner ging auf oder zu; detail enthält seinen Schlüssel und open.",
	},
	demo: {
		projects: "Projekte",
		archive: "Archiv",
		music: "Musik",
	},
};
