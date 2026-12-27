// <status-light> in de. Keys follow status-light.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Statusanzeige",
	description:
		"Ein farbiger Punkt mit Worten daneben, für den Zustand von etwas — einem Build, einem Dienst, einem Dokument. Die Worte sind der Status; die Farbe wiederholt ihn.",
	props: {
		ownColor: {
			description:
				"Eine eigene Farbe der Seite für den Punkt statt der der Variante. Den Status tragen weiterhin die Worte.",
		},
		label: {
			description:
				"Der Status in Worten. Ohne sie sagt die Anzeige jemandem, der Grün nicht von Rot unterscheidet, gar nichts.",
		},
		variant: {
			description:
				"Farbe und Bedeutung. Die ersten sechs werden als Bedeutung gelesen; die übrigen sind Farben, um Dinge zu unterscheiden.",
		},
		size: {
			description: "Größe des Punktes und seiner Worte.",
		},
		disabled: {
			description: "Die beschriebene Sache ist nicht im Spiel.",
		},
		live: {
			description: "Den Status ansagen, wenn er sich ändert. Aus für eine Anzeige, die einfach Teil der Seite ist.",
		},
	},
	presets: {
		ownColor: "Eine eigene Farbe",
		default: "Standard",
		positive: "Positiv",
		notice: "Hinweis",
		negative: "Negativ",
		color: "Eine der Farben",
		disabled: "Deaktiviert",
	},
	slots: {
		default: "Die Worte, anstelle der Eigenschaft `label`.",
	},
};
