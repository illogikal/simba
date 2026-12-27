// <switch> in de. Keys follow switch.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Schalter",
	description:
		"Eine Einstellung, die sofort greift. Für Fälle ohne Bestätigung; ein Kontrollkästchen ist für eine Wahl, die ein Formular später sendet.",
	props: {
		label: {
			description: "Die Worte neben dem Schalter: was er einschaltet.",
		},
		size: {
			description: "Größe des Schalters und seiner Worte.",
		},
		checked: {
			description: "Ob er an ist.",
		},
		emphasized: {
			description: "Der akzentuierte Schalter, für eine Einstellung mit Gewicht.",
		},
		readOnly: {
			description: "Lesbar und erreichbar, aber nicht umlegbar; der Zeiger zeigt es, und Screenreader erfahren es.",
		},
		disabled: {
			description: "Weder lesbar noch umlegbar.",
		},
		labelFirst: {
			description: "Die Worte zuerst, der Schalter am Ende — für eine Spalte von Einstellungen.",
		},
		name: {
			description: "Unter welchem Namen ein Formular ihn sendet.",
		},
		value: {
			description: "Was ein Formular sendet, wenn er an ist.",
		},
		fullWidth: {
			description: "Er füllt seine Spalte statt nur die Breite seiner Worte.",
		},
		helpText: {
			description: "Der Text darunter, für das, was die Beschriftung allein nicht sagt.",
		},
	},
	presets: {
		default: "Standard",
		on: "An",
		settingsRow: "Eine Reihe Einstellungen",
		readOnly: "Schreibgeschützt",
		disabled: "Deaktiviert",
	},
	events: {
		change: "Er wurde umgelegt — mit dem neuen Zustand und dem Wert, den er trägt.",
	},
};
