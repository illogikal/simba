// <opacity-checkerboard> in es. Keys follow opacity-checkerboard.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Tablero de opacidad",
	description: "Los cuadros grises de Spectrum detrás de lo transparente, para distinguir transparente de blanco.",
	props: {
		position: {
			description:
				"Dónde empiezan los cuadros, como posición de fondo CSS. Dos tableros contiguos encajan si la comparten. Vacío es arriba a la izquierda.",
		},
		size: {
			description: "El lado de un cuadro, como longitud CSS. Vacío es el de Spectrum.",
		},
	},
	presets: {
		default: "Predeterminado",
		small: "Cuadros pequeños",
		shifted: "Desplazado",
	},
	slots: {
		default: "Lo que va sobre el patrón.",
	},
	demo: {
		leaf: "Una hoja recortada",
	},
};
