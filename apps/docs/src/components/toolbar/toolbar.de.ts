// <toolbar> in de. Keys follow toolbar.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Werkzeugleiste",
	description:
		"Eine Reihe von Bedienelementen, die die Tastatur als einen Stopp behandelt: Tab führt zum zuletzt benutzten, die Pfeiltasten wechseln zwischen ihnen, Tab verlässt die Leiste. Textfelder behalten ihre Pfeiltasten.",
	props: {
		size: {
			description:
				"Eine Größe für die Bedienelemente darin: Jedes ohne eigene Größe übernimmt sie. Auto lässt sie, wie sie sind.",
		},
		overflow: {
			description:
				"Schaltflächen, die nicht passen, kommen in ein Mehr-Menü am Ende statt in eine neue Zeile. Nur Schaltflächen wandern; Auswahl und Suche bleiben.",
		},
		moreLabel: {
			description: "Wie die Schaltfläche des Mehr-Menüs heißt.",
		},
		label: {
			description: "Wofür die Bedienelemente sind; wird als Name vorgelesen. Nötig, wenn es mehrere gibt.",
		},
		wrap: {
			description: "Bedienelemente, die nicht passen, kommen in eine neue Zeile, statt abgeschnitten zu werden.",
		},
		gap: {
			description: "Der Abstand zwischen den Bedienelementen: eine Spectrum-Abstandsstufe oder ein CSS-Wert.",
		},
		plainTabbing: {
			description: "Schaltet die Pfeiltasten ab; jedes Bedienelement bleibt ein eigener Tab-Stopp.",
		},
		shortcuts: {
			description:
				"Tasten, die ihre Elemente von überall auf der Seite drücken, solange die Leiste da ist: mod+s=Save, eins pro Zeile oder durch Kommas getrennt. Rechts steht data-action, ID oder Beschriftung eines Elements; mod ist ⌘ auf dem Mac, sonst Strg. Nie beim Tippen in ein Textfeld.",
		},
	},
	presets: {
		small: "Kleine Elemente",
		overflow: "Mehr-Menü",
		default: "Pfeiltasten",
		plainTabbing: "Jedes Element ein Tab-Stopp",
		shortcuts: "Tastenkürzel",
	},
	slots: {
		default: "Die Bedienelemente, der Reihe nach.",
	},
	demo: {
		bold: "Fett",
		italic: "Kursiv",
		underline: "Unterstrichen",
		style: "Stil",
		body: "Fließtext",
		heading: "Überschrift",
		find: "Suchen",
		text: "Beispieltext",
		sample: "Drücke oben Fett, Kursiv oder Unterstrichen und sieh zu, wie sich diese Wörter ändern.",
	},
};
