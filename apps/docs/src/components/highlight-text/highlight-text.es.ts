// <highlight-text> in es. Keys follow highlight-text.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Texto resaltado",
	description: "Un rotulador: palabras con una franja de color detrás. El color es decoración y no se lee en voz alta.",
	props: {
		label: {
			description: "Las palabras que se marcan.",
		},
		color: {
			description: "De qué color de Spectrum es el rotulador.",
		},
		ownColor: {
			description: "Cualquier color CSS, que manda sobre el anterior.",
		},
		treatment: {
			description: "Una franja sobre las palabras, la línea entera llena, o una raya gruesa debajo.",
		},
		weight: {
			description: "Qué alta es la franja, como parte de la línea. 1 es la línea entera.",
		},
	},
	presets: {
		default: "Por defecto",
		underline: "Subrayado",
		full: "Línea entera",
		thin: "Franja fina",
		aColorOfYourOwn: "Color propio",
	},
	demo: {
		fromTheSlot: "desde el hueco",
		fromTheStore: "desde el store",
	},
	slots: {
		default: "Las palabras, cuando no se pasan como `label`.",
	},
};
