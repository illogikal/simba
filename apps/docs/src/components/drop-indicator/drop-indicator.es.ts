// <drop-indicator> in es. Keys follow drop-indicator.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Indicador de destino",
	description: "La línea que muestra dónde caería lo arrastrado, entre dos filas o entre dos columnas.",
	props: {
		vertical: {
			description: "Va de pie, para soltar entre dos columnas.",
		},
		label: {
			description:
				"Qué significa la línea, para quien no pueda verla. Sin etiqueta queda oculta para ellos, porque una línea entre dos filas no dice nada.",
		},
	},
	presets: {
		default: "Por defecto",
		vertical: "De pie",
		labelled: "Con nombre para el lector de pantalla",
	},
};
