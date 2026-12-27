// <scroll-area> in de. Keys follow scroll-area.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Scrollbereich",
	description:
		"Ein Bereich, der für sich scrollt und das Scrollen bei sich behält. Benannt ist er eine Region mit eigenem Tab-Stopp, damit auch die Tastatur scrollen kann.",
	props: {
		direction: {
			description: "In welche Richtung er scrollt.",
		},
		maxHeight: {
			description: "Wie hoch er höchstens wird, bevor er scrollt: eine CSS-Länge oder Pixel.",
		},
		label: {
			description: "Was er enthält; wird als Name einer Region vorgelesen. Benannt bekommt er einen Tab-Stopp.",
		},
		contain: {
			description: "Ein Wischen, das das Ende erreicht, scrollt nicht die Seite dahinter weiter.",
		},
	},
	presets: {
		default: "Nach unten",
		horizontal: "Quer",
	},
	slots: {
		default: "Was gescrollt wird.",
	},
	demo: {
		row: "Zeile %{n}",
	},
};
