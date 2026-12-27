// <help-text> in de. Keys follow help-text.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Hilfetext",
	description: "Die Zeile unter einem Feld: was erwartet wird — oder was an der Eingabe nicht stimmt.",
	props: {
		label: {
			description: "Was dort steht.",
		},
		variant: {
			description: "Grau für einen Hinweis, rot für einen Fehler.",
		},
		size: {
			description: "Schriftgröße, passend zum Feld darüber.",
		},
		icon: {
			description: "Das Warnzeichen vor den Text setzen. Nur beim roten.",
		},
		disabled: {
			description: "Ausgegraut, für ein abgeschaltetes Feld.",
		},
	},
	presets: {
		default: "Standard",
		error: "Fehler",
		large: "Groß",
		disabled: "Abgeschaltet",
	},
	slots: {
		default: "Der Text, wenn er nicht als `label` übergeben wird.",
	},
};
