// <tray> in es. Keys follow tray.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Bandeja",
	description:
		"Un panel que sube desde el borde inferior de la ventana sobre la página oscurecida, para lo que en una pantalla grande iría en un Popover o un diálogo: un menú, un selector, un formulario breve. Tan ancha como la ventana en vertical y de 375 px en horizontal.",
	props: {
		label: {
			description: "Cómo se llama la bandeja para los lectores de pantalla. Un título en su contenido la nombra mejor.",
		},
		dismissable: {
			description: "Un clic en la página oscurecida la cierra.",
		},
		dismissOnEscape: {
			description: "Escape la cierra.",
		},
		open: {
			description: "Si se muestra.",
		},
	},
	presets: {
		default: "Predeterminado",
		mustAnswer: "Hay que responder",
	},
	events: {
		close: "Se cerró, con Escape, un clic en la página o porque la página cambió open.",
	},
	slots: {
		default: "Lo que contiene la bandeja.",
	},
	demo: {
		open: "Abrir la bandeja",
		heading: "Ordenar por",
		name: "Nombre",
		date: "Fecha de modificación",
		size: "Tamaño",
	},
};
