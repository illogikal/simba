// <stepper> in de. Keys follow stepper.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Zahlenfeld",
	description:
		"Eine Zahl mit zwei kleinen Schaltflächen, die sie weiterzählen. Für Werte, die angetippt statt eingetippt werden — Kopien, Plätze, eine Zoomstufe.",
	props: {
		value: {
			description: "Die Zahl selbst. Woher sie auch kommt, sie landet auf einem Schritt und innerhalb der Grenzen.",
		},
		min: {
			description: "Der niedrigste Wert.",
		},
		max: {
			description: "Der höchste Wert.",
		},
		step: {
			description: "Wie weit ein Druck oder eine Pfeiltaste zählt. Auch Brüche: `0.25` zählt in Vierteln.",
		},
		label: {
			description: "Wofür die Zahl steht, über dem Feld.",
		},
		size: {
			description: "Größe des Feldes und seiner Schaltflächen.",
		},
		quiet: {
			description: "Kein Rahmen, bis überfahren oder fokussiert.",
		},
		autoWidth: {
			description: "Das Feld ist nur so breit wie seine Zahl statt fest breit.",
		},
		typable: {
			description: "Die Zahl kann auch getippt werden. Aus bleiben nur die Schaltflächen.",
		},
		disabled: {
			description: "Die Zahl kann weder gelesen noch geändert werden.",
		},
		readOnly: {
			description: "Die Zahl kann gelesen, aber nicht geändert werden.",
		},
		validation: {
			description: "Ob der Inhalt gültig, ungültig oder noch nicht bewertet ist.",
		},
		helpText: {
			description: "Die Worte unter dem Feld: was erwartet wird.",
		},
		errorText: {
			description: "Die Worte unter dem Feld, solange es ungültig ist — anstelle des Hilfetexts.",
		},
		name: {
			description: "Unter welchem Namen ein Formular die Zahl sendet.",
		},
	},
	presets: {
		default: "Standard",
		quiet: "Dezent",
		fractions: "In Vierteln",
		buttonsOnly: "Nur Schaltflächen",
		invalid: "Ungültig",
		disabled: "Deaktiviert",
	},
	events: {
		change: "Die Zahl hat sich geändert — durch Druck, Taste oder Tippen.",
	},
	slots: {
		contextualHelp:
			"Eine ContextualHelp (das ⓘ) hinter der Beschriftung, außerhalb von ihr, damit ihre Schaltfläche nicht als Teil des Feldnamens vorgelesen wird.",
	},
};
