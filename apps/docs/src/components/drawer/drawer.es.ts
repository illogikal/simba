// <drawer> in es. Keys follow drawer.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Cajón",
	description:
		"Un panel que entra desde un borde de la ventana, para los ajustes o los detalles que van al lado de la página y no encima.",
	props: {
		open: {
			description: "El cajón está a la vista.",
		},
		side: {
			description: "Desde qué borde entra. Inicio y fin siguen el sentido de lectura.",
		},
		size: {
			description: "Hasta dónde llega desde su borde.",
		},
		heading: {
			description: "La línea de arriba, que nombra lo que contiene.",
		},
		content: {
			description: "Lo que dice el cajón.",
		},
		dismissable: {
			description: "Añade la cruz de cerrar y deja que un toque fuera lo cierre.",
		},
		modal: {
			description: "Oscurece la página y retiene el teclado dentro del cajón hasta cerrarlo.",
		},
		dismissOnEscape: {
			description: "Escape cierra el cajón.",
		},
		label: {
			description: "Para qué es el cajón, para quien no pueda ver el título.",
		},
		closeLabel: {
			description: "Cómo se llama la cruz de cerrar.",
		},
	},
	presets: {
		default: "Por defecto",
		start: "Desde el borde inicial",
		bottom: "Desde abajo",
		large: "Grande",
	},
	slots: {
		default: "Lo que contiene el cajón.",
		footer: "La línea de abajo, para los botones.",
	},
	events: {
		close: "El cajón se cerró. El detalle dice qué lo cerró.",
	},
	demo: {
		open: "Mostrar el cajón",
		done: "Listo",
	},
};
