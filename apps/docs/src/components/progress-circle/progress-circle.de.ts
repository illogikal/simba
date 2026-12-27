// <progress-circle> in de. Keys follow progress-circle.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Fortschrittskreis",
	description:
		"Zeigt an, dass etwas lädt oder wie weit ein Vorgang fortgeschritten ist. Unbestimmt, wenn die Dauer unbekannt ist; mit einem Wert (0–100), wenn sie es ist.",
	props: {
		staticWhite: {
			description: "Weiß, was das Thema auch sagt — für einen Kreis auf Bild oder farbiger Fläche.",
		},
		ownColor: {
			description: "Eine eigene Farbe der Seite für den gefüllten Teil des Rings.",
		},
		size: {
			description: "Größe des Kreises.",
		},
		color: {
			description:
				"Farbe: Spectrums Blau auf Grau oder `current` für die umgebende Textfarbe (über einem Bild, auf farbigem Hintergrund, in einem Button).",
		},
		indeterminate: {
			description: "Dreht sich, ohne einen Wert anzuzeigen. Auch der Fall, wenn `value` nicht gesetzt ist.",
		},
		value: {
			description: "Fortschritt von 0 bis 100. Weglassen (oder `indeterminate` setzen), wenn die Dauer unbekannt ist.",
		},
		label: {
			description: "Zugänglicher Name der Fortschrittsleiste.",
		},
	},
	presets: {
		ownColor: "Eine eigene Farbe",
		default: "Standard",
		loadingIndeterminate: "Lädt (unbestimmt)",
		almostDone: "Fast fertig",
		overAnImage: "Über einem Bild",
	},
};
