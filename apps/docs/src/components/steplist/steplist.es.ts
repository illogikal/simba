// <steplist> in es. Keys follow steplist.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Lista de pasos",
	description:
		"Hasta dónde ha llegado la persona: una compra, un asistente, un formulario por partes. Todo lo anterior al paso actual se dibuja como hecho; lo posterior, como pendiente.",
	props: {
		steps: {
			description:
				"Los pasos: uno por línea o separados por comas, terminando en `!` para un paso al que no se puede saltar.",
		},
		at: {
			description: "En qué paso está la persona, contando desde cero.",
		},
		showLabels: {
			description: "Las palabras bajo cada marcador. Desactivado, siguen ahí para el lector de pantalla y el tooltip.",
		},
		interactive: {
			description: "Se puede saltar a los pasos, lo que convierte cada marcador en un botón.",
		},
		small: {
			description: "Marcadores más pequeños y espaciado más ajustado, para una lista dentro de otra cosa.",
		},
		tooltip: {
			description: "Las palabras del paso al pasar el puntero, para una lista sin etiquetas.",
		},
		label: {
			description: "Para qué es la lista entera; se lee como su nombre.",
		},
	},
	presets: {
		default: "Predeterminado",
		interactive: "Pasos a los que saltar",
		markersOnly: "Solo marcadores",
		small: "Pequeño",
	},
	events: {
		change: "La persona pasó a otro paso, con su número y sus palabras.",
	},
};
