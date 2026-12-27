// <dialog> in es. Keys follow dialog.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Diálogo",
	description:
		"Una ventana sobre la página que espera una respuesta: una confirmación, un formulario, un aviso que hay que leer antes que nada.",
	props: {
		open: {
			description: "El diálogo está a la vista.",
		},
		size: {
			description: "Lo ancho que es el diálogo, hasta llenar la ventana.",
		},
		heading: {
			description: "La línea de arriba, que nombra lo que se pregunta.",
		},
		header: {
			description: "Una segunda línea junto al título, para un paso o una fecha.",
		},
		content: {
			description: "Lo que dice el diálogo.",
		},
		footer: {
			description: "La línea de abajo, junto a los botones.",
		},
		dismissable: {
			description:
				"Añade la cruz de cerrar y deja que un toque fuera del diálogo lo cierre. Los botones del slot «buttons» siguen visibles.",
		},
		divider: {
			description: "Dibuja la raya bajo el título.",
		},
		modal: {
			description: "Oscurece la página y retiene el teclado dentro del diálogo hasta que se responda.",
		},
		dismissOnEscape: {
			description: "Escape cierra el diálogo.",
		},
		label: {
			description: "Para qué es el diálogo, para quien no pueda ver el título.",
		},
		closeLabel: {
			description: "Cómo se llama la cruz de cerrar.",
		},
	},
	presets: {
		default: "Por defecto",
		dismissable: "Con cruz de cerrar",
		small: "Pequeño",
		takeover: "Llenando la ventana",
	},
	slots: {
		default: "Lo que dice el diálogo.",
		hero: "Una imagen de lado a lado, sobre el título.",
		buttons: "Los botones de abajo a la derecha.",
	},
	events: {
		close: "El diálogo se cerró. El detalle dice qué lo cerró.",
	},
	demo: {
		open: "Mostrar el diálogo",
		cancel: "Cancelar",
		confirm: "Confirmar",
	},
};
