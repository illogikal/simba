// <progress-circle> in es. Keys follow progress-circle.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Círculo de progreso",
	description:
		"Muestra que algo se está cargando o cuánto ha avanzado una operación. Indeterminado cuando se desconoce la duración; con un valor (0–100) cuando se conoce.",
	props: {
		staticWhite: {
			description: "Blanco diga lo que diga el tema, para un círculo sobre una imagen o un panel de color.",
		},
		ownColor: {
			description: "Un color propio de la página para la parte llena del anillo.",
		},
		size: {
			description: "Tamaño del círculo.",
		},
		color: {
			description:
				"Color: el azul de Spectrum sobre gris, o `current` para el color del texto que lo rodea (sobre una imagen, un fondo de color o dentro de un botón).",
		},
		indeterminate: {
			description: "Gira sin mostrar un valor. También es el caso siempre que `value` no esté establecido.",
		},
		value: {
			description: "Progreso de 0 a 100. Omítalo (o establezca `indeterminate`) cuando se desconozca la duración.",
		},
		label: {
			description: "Nombre accesible de la barra de progreso.",
		},
	},
	presets: {
		ownColor: "Un color propio",
		default: "Predeterminado",
		loadingIndeterminate: "Cargando (indeterminado)",
		almostDone: "Casi listo",
		overAnImage: "Sobre una imagen",
	},
};
