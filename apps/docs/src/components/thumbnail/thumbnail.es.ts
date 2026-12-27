// <thumbnail> in es. Keys follow thumbnail.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Miniatura",
	description:
		"Una pequeña vista previa cuadrada de una imagen, una capa o un color. Una imagen con transparencia deja ver un tablero de ajedrez, para distinguir transparente de blanco.",
	props: {
		src: {
			description: "Dirección de la imagen.",
		},
		alt: {
			description:
				"Lo que muestra la imagen, para quien no la ve. Vacío la marca como decoración, lo correcto cuando una etiqueta al lado ya dice lo mismo.",
		},
		size: {
			description: "Tamaño de miniatura de Spectrum, de 50 a 1000. Cualquier número se dibuja con el más cercano.",
		},
		cover: {
			description: "La imagen llena el cuadrado y se recorta, en vez de caber dentro.",
		},
		layer: {
			description: "Se dibuja como una capa de un panel de capas, con marco y estado seleccionado.",
		},
		background: {
			description: "Un color detrás de la imagen, en lugar del tablero de ajedrez.",
		},
		selected: {
			description: "Marcada como la elegida, para una capa.",
		},
		disabled: {
			description: "Atenuada: se ve, pero no está disponible.",
		},
	},
	presets: {
		selected: "Seleccionada",
		default: "Predeterminado",
		transparent: "Con transparencia",
		cover: "Recortada para llenar",
		background: "Sobre un color",
		layer: "Una capa seleccionada",
		large: "Grande",
		disabled: "Deshabilitado",
	},
};
