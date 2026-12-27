// <card-container> in de. Keys follow card-container.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Kartenraster",
	description:
		"Das Raster, in dem ein Satz Karten sitzt. Es setzt so viele nebeneinander, wie der Platz zulässt, und zeichnet keine zu schmal.",
	props: {
		gap: {
			description: "Wie viel Luft zwischen den Karten.",
		},
		minCardWidth: {
			description: "Wie schmal eine Karte höchstens wird, bevor das Raster eine Spalte streicht.",
		},
		scrolls: {
			description: "Eine Reihe, die seitlich scrollt, statt eines umbrechenden Rasters.",
		},
		padded: {
			description: "Platz um den ganzen Satz, so groß wie der Abstand.",
		},
		label: {
			description: "Was der Satz ist, wird vor ihm vorgelesen.",
		},
	},
	presets: {
		default: "Standard",
		wide: "Breite Karten",
		scrolls: "Scrollende Reihe",
		padded: "Mit Rand",
	},
	slots: {
		default: "Die Karten.",
	},
	demo: {
		report: "Quartalsbericht",
		photos: "Fotos",
		notes: "Besprechungsnotizen",
		budget: "Budget",
	},
};
