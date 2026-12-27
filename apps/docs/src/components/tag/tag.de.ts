// <tag> in de. Keys follow tag.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Tag",
	description:
		"Eine ausgewählte oder angewendete Sache, als Chip dargestellt, wahlweise mit einem Zeichen davor und einem Kreuz zum Entfernen. Ein Tag mit Kreuz ist eine Wahl, die zurückgenommen werden kann; eines ohne ist eine Beschriftung.",
	props: {
		label: {
			description: "Die Wörter des Tags.",
		},
		size: {
			description: "Größe des Tags.",
		},
		icon: {
			description: "Ein Workflow-Symbol vor den Wörtern.",
		},
		avatar: {
			description:
				"Ein Gesicht vor den Wörtern, wenn das Tag für eine Person steht. Ein Tag zeigt Gesicht oder Symbol, nicht beides.",
		},
		removable: {
			description: "Setzt ein Kreuz ans Ende. Es meldet nur, dass das Tag weg soll, und entfernt selbst nichts.",
		},
		selected: {
			description: "Stellt es als ausgewählt dar.",
		},
		emphasized: {
			description: "Stellt ein ausgewähltes Tag in der Akzentfarbe statt in Grau dar.",
		},
		invalid: {
			description: "Mit diesem stimmt etwas nicht — zu viele, nicht erlaubt, nicht gefunden.",
		},
		disabled: {
			description: "Graut es aus und reagiert nicht auf Klicks.",
		},
		value: {
			description:
				"Wofür es steht, wenn die gezeigten Wörter nicht die Sache selbst sind. Das geht mit dem remove-Ereignis hinaus.",
		},
		listRole: {
			description:
				"Was dieses Tag in der Liste um es herum ist. Ein einzelnes Tag hat keine Rolle: 'listitem' außerhalb einer Liste ist eine Lüge, die ein Prüfer bemerkt.",
		},
		color: {
			description: "Welche der Badge-Farben dieses Tag trägt. `none` ist das gewöhnliche graue.",
		},
		soft: {
			description: "Dieselbe Farbe zurückgenommen: ein Hauch dahinter statt darunter.",
		},
		ownColor: {
			description:
				"Eine eigene Farbe der Seite, als beliebige CSS-Farbe. Sie schlägt `color` und auch `--mod-tag-color` aus einem Stylesheet.",
		},
	},
	presets: {
		default: "Standard",
		removable: "Mit Kreuz",
		icon: "Mit Symbol",
		avatar: "Mit Gesicht",
		selected: "Ausgewählt",
		invalid: "Etwas stimmt nicht",
		disabled: "Deaktiviert",
	},
	slots: {
		default: "Die Wörter des Tags, wenn sie kein einfacher Text sind.",
	},
	events: {
		remove: "Wenn das Kreuz gedrückt wird, mit dem, wofür das Tag steht.",
	},
};
