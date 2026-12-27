// <modal> in es. Keys follow modal.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Modal",
	description:
		"La caja que aparece sobre una página atenuada, con lo que quieras dentro. Un diálogo es la caja con título y botones; esto es el contenedor para contenido propio.",
	props: {
		open: {
			description: "Si la caja está abierta.",
		},
		size: {
			description: "Cuánto ocupa de la ventana. Las dos últimas la llenan.",
		},
		label: {
			description: "Cómo se llama la caja, para el lector de pantalla.",
		},
		dismissable: {
			description: "Pulsar la página atenuada la cierra.",
		},
		dismissOnEscape: {
			description: "Escape la cierra. Desactívalo si hay que responder.",
		},
		responsive: {
			description: "En ventanas de móvil, llenar la pantalla en vez de flotar en el medio.",
		},
	},
	presets: {
		cannotEscape: "Escape no la cierra",
		default: "Por defecto",
		large: "Grande, se puede cerrar",
		fullscreen: "Llenando la ventana",
	},
	slots: {
		default: "Lo que va dentro de la caja.",
	},
	events: {
		close: "La caja se ha ido: por Escape, por una pulsación fuera, o porque se lo han dicho.",
	},
	demo: {
		open: "Ábrela",
		close: "Cerrar",
		heading: "Elige un plan",
		text: "Todo lo de Standard, más lo que pediste.",
	},
};
