// <form> in de. Keys follow form.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Formular",
	description:
		"Felder mit ihren Beschriftungen, darüber oder in einer eigenen Spalte daneben, und die Schaltflächen zum Absenden. Jedes Feld steht mit seiner Beschriftung in einem FormItem. Es ist ein echtes Formular: Enter sendet es ab, der Browser prüft Pflichtfelder, und submit enthält die Werte.",
	props: {
		labelPosition: {
			description: "Beschriftungen über den Feldern oder in einer eigenen Spalte daneben.",
		},
		labelAlignment: {
			description: "Wie Beschriftungen neben den Feldern in ihrer Spalte ausgerichtet sind.",
		},
		disabled: {
			description: "Schaltet alle Felder darin auf einmal ab.",
		},
		name: {
			description: "Der Name des Formulars, für die Skripte der Seite.",
		},
		action: {
			description:
				"Wohin der Browser es sendet. Leer behält es in der Seite: submit enthält die Werte, und die Seite sendet sie.",
		},
		method: {
			description: "Wie der Browser es sendet, wenn es eine action hat.",
		},
		noValidate: {
			description: "Überspringt die Prüfungen des Browsers, für eine Seite mit eigenen.",
		},
		label: {
			description: "Wie das Formular für Screenreader heißt; damit wird es zu einer Landmarke.",
		},
	},
	presets: {
		default: "Beschriftungen darüber",
		side: "Beschriftungen daneben",
		sideEnd: "Beschriftungen daneben, am Ende",
		disabled: "Deaktiviert",
	},
	events: {
		submit: "Es wurde abgesendet; detail enthält values, einen je Feldname, und das Formularelement.",
		reset: "Alle Felder wurden zurückgesetzt.",
	},
	slots: {
		default: "Die FormItems, jeweils Beschriftung und Feld.",
	},
	demo: {
		name: "Name",
		email: "E-Mail",
		updates: "Neuigkeiten erhalten",
		reset: "Leeren",
		send: "Senden",
	},
};
