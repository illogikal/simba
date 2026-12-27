// <time-field> in de. Keys follow time-field.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Zeitfeld",
	description:
		"Eine Uhrzeit, getippt oder gewählt. Es nimmt eine Uhrzeit so, wie man sie schreibt — 14:30, 2pm, 9h30 —, zeigt sie in der Schreibweise der Lesenden und sendet HH:MM im 24-Stunden-Format.",
	props: {
		value: {
			description: "Die Uhrzeit, die ein Formular sendet: HH:MM im 24-Stunden-Format, oder leer.",
		},
		text: {
			description: "Was im Feld steht, während getippt wird. Von der Komponente geschrieben.",
		},
		label: {
			description: "Die Worte über dem Feld.",
		},
		placeholder: {
			description: "Wird angezeigt, solange das Feld leer ist.",
		},
		locale: {
			description: "Die Sprache, in der die Uhrzeit geschrieben wird. Leer ist die der Lesenden.",
		},
		min: {
			description: "Die früheste Uhrzeit, als HH:MM. Die Liste beginnt dort, und eine frühere Uhrzeit ist ungültig.",
		},
		max: {
			description: "Die späteste Uhrzeit, als HH:MM. Liegt sie vor min, reicht der Bereich über Mitternacht.",
		},
		step: {
			description: "Minuten zwischen den Uhrzeiten der Liste, und wie weit die Pfeiltasten die Uhrzeit verschieben.",
		},
		size: {
			description: "Größe des Feldes und seiner Bedienelemente.",
		},
		quiet: {
			description: "Lässt den Rahmen weg, bis das Feld benutzt wird.",
		},
		sideLabel: {
			description: "Die Beschriftung neben statt über dem Feld.",
		},
		fullWidth: {
			description: "Das Feld füllt seinen Container.",
		},
		clearable: {
			description: "Ein Kreuz am Ende des Feldes, das es leert.",
		},
		validation: {
			description:
				"Gültig, ungültig oder keines von beidem. Text, der keine Uhrzeit ist, oder eine Uhrzeit außerhalb von min und max ist in jedem Fall ungültig.",
		},
		helpText: {
			description: "Eine Zeile unter dem Feld.",
		},
		errorText: {
			description: "Ersetzt den Hilfetext, solange das Feld ungültig ist.",
		},
		required: {
			description: "Das Formular wird ohne diesen Wert nicht gesendet.",
		},
		readOnly: {
			description: "Wird angezeigt und vorgelesen, aber nicht geändert.",
		},
		disabled: {
			description: "Das Feld kann nicht benutzt werden.",
		},
		name: {
			description: "Der Name, unter dem ein Formular die Uhrzeit als HH:MM sendet.",
		},
		open: {
			description: "Ob die Liste offen ist.",
		},
	},
	presets: {
		default: "Standard",
		officeHours: "Bürozeiten, alle 15 Minuten",
		german: "Auf Deutsch",
		open: "Offen",
		sideLabel: "Beschriftung daneben",
		invalid: "Ungültig",
		disabled: "Deaktiviert",
	},
	events: {
		change:
			"Eine Uhrzeit steht fest: gewählt, per Pfeiltaste erreicht oder getippt und verlassen. Das Detail trägt den Wert und den Text.",
		input: "Die Uhrzeit wird gerade getippt.",
		open: "Die Liste ging auf oder zu.",
	},
};
