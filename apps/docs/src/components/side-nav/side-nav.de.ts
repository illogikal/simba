// <side-nav> in de. Keys follow side-nav.en.ts; tools/docs-registry.ts assembles them.
export default {
	demo: {
		overview: "Übersicht",
		reports: "Berichte",
		settings: "Einstellungen",
		recent: "Zuletzt",
		all: "Alles",
		daily: "Täglich",
		weekly: "Wöchentlich",
	},
	name: "Seitennavigation",
	description:
		"Die Liste der Seiten am Rand einer App. Die Zeilen werden als Kinder geschrieben: je ein Link auf eine Seite oder eine Überschrift über einer Gruppe.",
	props: {
		multiLevel: {
			description: "Zeilen können eigene Zeilen enthalten, die eingerückt darunter erscheinen.",
		},
		hasIcon: {
			description: "Jede Zeile hält Platz für ein Symbol frei, damit die Worte bündig stehen.",
		},
		label: {
			description: "Wofür die ganze Liste steht; wird als ihr Name vorgelesen.",
		},
		value: {
			description: "Welche Zeile die aktuelle Seite ist — verglichen mit dem Wert oder Link jeder Zeile.",
		},
		disabled: {
			description: "Keine Zeile lässt sich drücken.",
		},
	},
	presets: {
		default: "Standard",
		icons: "Mit Symbolen",
		multiLevel: "Gruppen und Überschriften",
		disabled: "Deaktiviert",
	},
	slots: {
		default:
			"Die Zeilen: je ein SideNavItem mit Beschriftung und Link oder Wert — oder eine Überschrift mit Zeilen darin.",
	},
	events: {
		select: "Eine Zeile wurde gedrückt, mit Wert, Worten und Link.",
	},
};
