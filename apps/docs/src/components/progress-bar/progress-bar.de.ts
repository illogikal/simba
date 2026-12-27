// <progress-bar> in de. Keys follow progress-bar.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Fortschrittsbalken",
	description:
		"Wie weit eine Aufgabe fortgeschritten ist. Ohne Wert ist es der gleitende Balken, für eine Aufgabe unbekannter Länge.",
	props: {
		ownColor: {
			description: "Eine eigene Farbe der Seite für die Füllung statt des voreingestellten Blaus.",
		},
		value: {
			description:
				"Wie weit die Aufgabe ist, zwischen min und max. Ohne Angabe gleitet der Balken, statt sich zu füllen.",
		},
		min: {
			description: "Die Zahl, bei der die Leiste beginnt.",
		},
		max: {
			description: "Die Zahl, bei der die Leiste endet.",
		},
		label: {
			description: "Worum es geht. Ein Balken ohne Beschriftung ist nicht lesbar.",
		},
		size: {
			description: "Höhe der Leiste und Größe der Worte.",
		},
		indeterminate: {
			description: "Der gleitende Balken, auch wenn ein Wert angegeben ist.",
		},
		showValue: {
			description: "Zeichnet den Fortschritt am Ende der Beschriftungszeile.",
		},
		valueLabel: {
			description: "Die Worte für den Wert, wenn ein Prozentsatz nicht das Gemeinte ist.",
		},
		sideLabel: {
			description: "Die Beschriftung neben dem Balken statt darüber.",
		},
		staticWhite: {
			description: "Weiß, was das Thema auch sagt — für einen Balken auf Bild oder farbiger Fläche.",
		},
	},
	presets: {
		ownColor: "Eine eigene Farbe",
		default: "Standard",
		indeterminate: "Noch kein Wert",
		sideLabel: "Beschriftung daneben",
		ownWords: "Eigene Worte",
		large: "Groß",
	},
	slots: {
		default: "Worte für die Beschriftung, anstelle der Eigenschaft `label`.",
	},
};
