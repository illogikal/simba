// <clear-button> in es. Keys follow clear-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Botón de borrar",
	description: "La crucecita redonda que vacía un campo, quita una etiqueta o saca una imagen de una subida.",
	props: {
		label: {
			description: "Qué borra. El botón es una cruz sin palabras, así que sin esto no dice nada.",
		},
		size: {
			description: "Tamaño del botón y de su cruz.",
		},
		treatment: {
			description:
				"Estándar para la página, sobre fondo para un color o una imagen, blanco fijo para una superficie oscura.",
		},
		quiet: {
			description: "Quita el fondo redondo hasta que el puntero pasa por encima.",
		},
		disabled: {
			description: "El botón no se puede pulsar.",
		},
	},
	presets: {
		default: "Predeterminado",
		quiet: "Discreto",
		overBackground: "Sobre un fondo",
		disabled: "Deshabilitado",
	},
};
