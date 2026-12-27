// <spacing-field> in de. Keys follow spacing-field.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Abstandsfeld",
	description:
		"Eine Länge, die eine Variable enthalten kann. Ein Stepper kann nur eine Zahl halten, und die meisten Längen einer thematisierten Seite sind keine Zahlen, sondern Namen — also ein Textfeld mit der Abstandsskala dahinter, und was getippt wird, bleibt erhalten.",
	props: {
		clearable: {
			description: "Zeichnet das Kreuz, das das Feld leert.",
		},
		value: {
			description:
				"Die Länge, genau wie getippt oder gewählt: `12px`, `0`, `auto`, `var(--spectrum-spacing-200)`. Wird nie in ihren Ergebniswert umgeschrieben.",
		},
		label: {
			description: "Die Worte über dem Feld.",
		},
		placeholder: {
			description: "Wird angezeigt, solange das Feld leer ist.",
		},
		scale: {
			description:
				"Die Tokens der Liste, eines pro Zeile oder per Komma getrennt. Leer bedeutet Spectrums eigene Abstandsskala.",
		},
		variables: {
			description: "Auch die Variablen der Seite anbieten, beschränkt auf jene, die als Länge herauskommen.",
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
		validation: {
			description: "Gültig, ungültig oder keines von beidem.",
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
			description: "Der Name, unter dem ein Formular den Wert sendet.",
		},
		resolved: {
			description: "Was die Variable im Feld hier ergibt. Von der Komponente geschrieben.",
		},
		chain: {
			description: "Die Namen, die eine Variable bis zu ihrem Wert durchläuft. Von der Komponente geschrieben.",
		},
		open: {
			description: "Ob die Liste offen ist.",
		},
	},
	presets: {
		default: "Standard",
		aPlainLength: "Eine einfache Länge",
		pageVariables: "Variablen der Seite",
		sideLabel: "Beschriftung daneben",
		invalid: "Ungültig",
		disabled: "Deaktiviert",
	},
	events: {
		change: "Die Länge hat sich geändert.",
		input: "Die Länge wird gerade getippt.",
		open: "Die Liste ging auf oder zu.",
	},
};
