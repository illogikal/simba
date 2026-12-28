// <coach-mark> in es. Keys follow coach-mark.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Marca de guía",
	description:
		"La tarjeta en la que se detiene un recorrido guiado: un título, una imagen, unas palabras sobre una cosa de la página y los botones que siguen adelante.",
	props: {
		title: {
			description: "El título: la única cosa de la que trata esta parada.",
		},
		step: {
			description: "Qué parada es esta. Solo se muestra junto al total.",
		},
		steps: {
			description: "Cuántas paradas tiene el recorrido. Solo se muestra junto a la actual.",
		},
		image: {
			description: "Una imagen o un vídeo corto sobre las palabras, como URL.",
		},
		imageAlt: {
			description: "Qué muestra la imagen, para quien no pueda verla.",
		},
		mobile: {
			description:
				"Disposición estrecha: los botones se estiran y el menú se mueve, como Spectrum lo dibuja en el móvil.",
		},
		open: {
			description:
				"Si la tarjeta está visible. Una parada del recorrido aparece cuando el recorrido llega y luego se va.",
		},
		placement: {
			description:
				"Con un ancla (el elemento del que trata), de qué lado se pone la tarjeta. Cambia al otro lado si no hay espacio.",
		},
		anchored: {
			description:
				"Apuntar la marca a un indicador, como hace un recorrido: la tarjeta aparece a su lado en la capa superior. No es una propiedad de la marca: en código, pasa el elemento como anchor.",
		},
	},
	presets: {
		default: "Predeterminado",
		withImage: "Con imagen",
		alone: "Por sí sola",
		mobile: "Estrecha",
		shut: "Cerrada",
		pointing: "Apuntando a algo",
	},
	slots: {
		menu: "Un menú junto al título, para salir del recorrido o saltárselo.",
		footer: "Los botones que hacen avanzar el recorrido.",
		default: "Lo que dice esta parada del recorrido.",
	},
	demo: {
		body: "Reduce una lista larga a lo que estabas buscando.",
		previous: "Anterior",
		next: "Siguiente",
		show: "Mostrar el aviso",
		hide: "Ocultar el aviso",
	},
};
