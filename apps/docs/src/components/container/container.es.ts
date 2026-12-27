// <container> in es. Keys follow container.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Contenedor",
	description:
		"Mantiene el contenido a un ancho legible, con espacio a ambos lados. S es una columna de lectura, M una página de formularios, L una página con tablas; o un ancho propio.",
	props: {
		size: {
			description: "Hasta qué ancho puede llegar el contenido.",
		},
		maxWidth: {
			description: "Un ancho propio en lugar del del tamaño: una longitud CSS o píxeles.",
		},
		padding: {
			description: "Espacio a cada lado, que es lo único que tiene una ventana estrecha.",
		},
		centered: {
			description: "En el centro en lugar de al principio.",
		},
	},
	presets: {
		default: "Página ancha",
		reading: "Columna de lectura",
		own: "Ancho propio",
	},
	slots: {
		default: "El contenido de la página.",
	},
	demo: {
		content: "Contenido",
	},
};
