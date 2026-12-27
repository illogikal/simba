// <illustrated-message> in es. Keys follow illustrated-message.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Mensaje ilustrado",
	description:
		"Un dibujo, una línea que dice qué ha pasado y otra que dice qué hacer. Para una lista vacía, una búsqueda sin resultados o una página que no existe.",
	props: {
		heading: {
			description: "La línea que dice qué ha pasado.",
		},
		description: {
			description: "La línea que dice qué hacer.",
		},
		illustration: {
			description: "Qué dibujo mostrar. Elige «none» para poner uno propio en el hueco de ilustración.",
		},
		cta: {
			description: "Dejar sitio bajo el texto para un botón.",
		},
	},
	presets: {
		default: "Por defecto",
		noResults: "Sin resultados",
		error: "Ya no está",
		wordsOnly: "Solo texto",
	},
	slots: {
		default: "La línea que dice qué hacer, cuando no se pasa como `description`.",
		illustration: "Un dibujo propio en lugar de los incluidos.",
		heading: "La línea que dice qué ha pasado, cuando no se pasa como `heading`.",
		cta: "El botón bajo el texto. Necesita `cta`.",
	},
};
