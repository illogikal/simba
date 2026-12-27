// <flag> in de. Keys follow flag.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Flagge",
	description:
		"Die Flagge eines Landes oder einer Region, in ihrer eigenen Form und Farben, mit dem Namen des Landes für Screenreader. Die Zeichnungen sind lipis' flag-icons (MIT), einzeln geladen wie jedes Icon-Set.",
	props: {
		country: {
			description:
				"Der ISO-3166-Code: jp, br, gb; auch einige Regionen wie gb-sct, eu und un. Groß- oder Kleinschreibung egal.",
		},
		square: {
			description: "Die quadratische Fassung, für einen runden oder quadratischen Platz; sonst die 4:3-Fassung.",
		},
		size: {
			description: "Die Höhe der Flagge als Textgröße: sie steht in einer Textzeile.",
		},
		label: {
			description:
				"Was ein Screenreader sagt. Leer gelassen: der Name des Landes in der Sprache der Seite, jp wird also als Japan gehört.",
		},
		decorative: {
			description: "Sagt einem Screenreader nichts: für eine Flagge neben dem bereits ausgeschriebenen Ländernamen.",
		},
	},
	presets: {
		default: "Japan",
		large: "Groß",
		square: "Quadratisch",
		region: "Eine Region (Schottland)",
		named: "Mit eigenem Namen",
	},
};
