// <tour> in es. Keys follow tour.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Recorrido",
	description:
		"Un paseo guiado por la página: una tarjeta que se detiene en una cosa tras otra y dice para qué es cada una.",
	props: {
		steps: {
			description:
				"Las paradas: a qué apunta cada una, como selector CSS, y qué dice allí. Una parada sin objetivo se muestra en el centro de la ventana.",
		},
		index: {
			description: "Qué parada está a la vista, contando desde 0.",
		},
		open: {
			description: "El recorrido está en marcha.",
		},
		overlay: {
			description: "Atenuar el resto de la página y dejar un hueco alrededor de lo señalado.",
		},
		spotlightPadding: {
			description: "Cuánto se sale el hueco del objetivo, en píxeles.",
		},
		dismissOnEscape: {
			description: "Escape termina el recorrido.",
		},
		backLabel: {
			description: "Cómo se llama el botón de una parada atrás.",
		},
		nextLabel: {
			description: "Cómo se llama el botón de una parada adelante.",
		},
		doneLabel: {
			description: "Qué dice ese mismo botón en la última parada.",
		},
		skipLabel: {
			description: "Cómo se llama el botón para salir antes.",
		},
		skippable: {
			description: "Dibujar el botón para salir antes.",
		},
	},
	presets: {
		default: "Por defecto",
		noOverlay: "Sin atenuar",
		wideSpotlight: "Hueco más amplio",
		noSkip: "Sin salida anticipada",
	},
	slots: {
		default: "Lo que dice la parada, cuando la parada no lleva las palabras.",
	},
	events: {
		start: "Empezó el recorrido.",
		step: "El recorrido pasó a otra parada. El detalle lleva cuál y a qué apunta.",
		end: "El recorrido terminó o se abandonó.",
	},
	demo: {
		start: "Enséñame",
		filtersTitle: "Filtros",
		filters: "Reducir una lista larga a lo que buscabas.",
		saveTitle: "Guardar",
		save: "Conservar una búsqueda que sabes que volverás a querer.",
		shareTitle: "Compartir",
		share: "Enviar a otra persona lo que estás viendo.",
	},
};
