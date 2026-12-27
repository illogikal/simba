// <action-menu> in de. Keys follow action-menu.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Aktionsmenü",
	description:
		"Eine Schaltfläche, die ein kurzes Menü mit möglichen Aktionen öffnet. Die Zeilen sind ihre Kinder; eine Auswahl meldet, was gewählt wurde, und schließt das Menü.",
	props: {
		placement: {
			description:
				"Auf welcher Seite der Schaltfläche das Menü aufgeht. Ist dort kein Platz, wechselt es auf die andere Seite.",
		},
		tip: {
			description: "Gibt dem Menü ein kleines Dreieck, das auf die Schaltfläche zurückzeigt.",
		},
		size: {
			description: "Größe der Schaltfläche und der Zeilen.",
		},
		label: {
			description:
				"Was die Schaltfläche tut. Sie trägt ein Symbol und keine Worte, sagt also ohne Beschriftung nichts.",
		},
		icon: {
			description: "Das Symbol auf der Schaltfläche. Die drei Punkte trägt ein Aktionsmenü fast überall.",
		},
		alignment: {
			description: "An welcher Kante der Schaltfläche das Menü ausgerichtet wird.",
		},
		quiet: {
			description: "Lässt den Hintergrund der Schaltfläche weg, bis der Zeiger darauf liegt.",
		},
		disabled: {
			description: "Die Schaltfläche lässt sich nicht drücken und das Menü nicht öffnen.",
		},
		open: {
			description: "Ob das Menü zu sehen ist. Jedes andere Schließen kommt hier an.",
		},
	},
	presets: {
		default: "Standard",
		open: "Offen",
		quiet: "Leise",
		disabled: "Deaktiviert",
		tip: "Mit Spitze",
	},
	demo: {
		rename: "Umbenennen",
		duplicate: "Duplizieren",
		sortName: "Nach Name sortieren",
		sortDate: "Nach Datum sortieren",
		rulers: "Lineale zeigen",
		delete: "Löschen",
	},
	slots: {
		default: "Die Zeilen, als `<ActionMenuItem>`-Kinder.",
	},
};
