// <page-header> in es. Keys follow page-header.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Encabezado de página",
	description:
		"El título de una página, una línea sobre para qué sirve y sus acciones en la misma fila. Las acciones pasan debajo del título cuando el encabezado, no la ventana, se queda sin espacio.",
	props: {
		heading: {
			description: "El título de la página.",
		},
		description: {
			description: "Una o dos frases bajo el título.",
		},
		level: {
			description: "Qué nivel de encabezado es en el esquema; el título de la página es su h1.",
		},
		size: {
			description: "El tamaño del título, en la escala de encabezados de Spectrum.",
		},
		divider: {
			description: "Una línea bajo todo el encabezado, entre él y la página.",
		},
	},
	presets: {
		default: "Con una acción",
		divider: "Con separador",
		small: "Tamaño de sección",
	},
	slots: {
		actions: "Botones para lo que se puede hacer en la página, al final de la fila del título.",
		default: "Lo que va bajo todo el encabezado: migas de pan, pestañas.",
	},
	demo: {
		action: "Redactar",
	},
};
