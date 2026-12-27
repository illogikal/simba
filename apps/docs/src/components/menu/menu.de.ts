// <menu> in de. Keys follow menu.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Menü",
	description:
		"Die Liste, die sich aus einer Schaltfläche, einem Picker oder einem Feld öffnet — Dinge zum Tun oder zur Auswahl. Nur die Liste: Öffnen und Platzieren gehören dem, was sie hält.",
	props: {
		label: {
			description: "Wie das Menü insgesamt heißt, für Screenreader.",
		},
		size: {
			description: "Größe der Zeilen und ihrer Schrift.",
		},
		role: {
			description: "Wofür das Menü da ist: Dinge zum Tun, zur Auswahl, oder eine Gruppe innerhalb eines solchen.",
		},
		selection: {
			description: "Wie viele Zeilen gleichzeitig gewählt sein können. „none“ ist ein Aktionsmenü.",
		},
		roving: {
			description: "Die Pfeiltasten bewegen den Fokus von Zeile zu Zeile. Aus, wenn der Fokus woanders hingehört.",
		},
	},
	presets: {
		default: "Standard",
		settings: "Einstellungen zum Ankreuzen",
		options: "Optionen zur Auswahl",
		large: "Groß",
	},
	slots: {
		default: "Die Zeilen: MenuItem, MenuSection und MenuDivider.",
	},
	events: {
		select: "Eine Zeile wurde gewählt, mit Wert und Text.",
	},
	demo: {
		rename: "Umbenennen",
		duplicate: "Duplizieren",
		export: "Exportieren",
		exportKinds: "PNG, JPG oder PDF",
		delete: "Löschen",
	},
};
