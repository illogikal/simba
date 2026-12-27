// <clear-button> in de. Keys follow clear-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Löschschaltfläche",
	description:
		"Das kleine runde Kreuz, das ein Feld leert, ein Tag entfernt oder ein Bild wieder aus einem Upload nimmt.",
	props: {
		label: {
			description: "Was sie löscht. Die Schaltfläche ist ein Kreuz ohne Worte, ohne das sagt sie nichts.",
		},
		size: {
			description: "Größe der Schaltfläche und ihres Kreuzes.",
		},
		treatment: {
			description:
				"Standard für die Seite, über Hintergrund für Farbe oder Bild, statisch weiß für eine dunkle Fläche.",
		},
		quiet: {
			description: "Lässt den runden Hintergrund weg, bis der Zeiger darauf liegt.",
		},
		disabled: {
			description: "Die Schaltfläche lässt sich nicht drücken.",
		},
	},
	presets: {
		default: "Standard",
		quiet: "Leise",
		overBackground: "Über Hintergrund",
		disabled: "Deaktiviert",
	},
};
