// <floating-action-button> in de. Keys follow floating-action-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Schwebende Aktionsschaltfläche",
	description:
		"Die runde Schaltfläche über der Seite, für das eine, wofür sie meist da ist: eine Nachricht schreiben, einen Eintrag anlegen, einen Anruf beginnen.",
	props: {
		variant: {
			description: "Wie laut die Schaltfläche ist.",
		},
		icon: {
			description: "Welches Symbol sie trägt.",
		},
		label: {
			description: "Was die Schaltfläche tut, für wen das Symbol nicht sehen kann.",
		},
		disabled: {
			description: "Die Schaltfläche lässt sich nicht drücken und wird von der Tastatur übersprungen.",
		},
		size: {
			description: "Größe der Schaltfläche und des Symbols darin.",
		},
	},
	presets: {
		default: "Standard",
		secondary: "Zweitrangig",
		disabled: "Deaktiviert",
		danger: "Gefahr",
		light: "Über einem Bild",
		large: "Groß",
		small: "Klein",
	},
	events: {
		click: "Die Schaltfläche wurde gedrückt.",
	},
};
