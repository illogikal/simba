// <pagination> in es. Keys follow pagination.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Paginación",
	description:
		"La forma de recorrer una lista que no cabe en una pantalla, en las tres formas de Spectrum: Anterior y Siguiente, un campo para el número de página, o un botón por página.",
	props: {
		variant: {
			description: "Cuál de las tres formas se dibuja.",
		},
		page: {
			description: "La página que se está viendo, contando desde 1.",
		},
		total: {
			description: "Cuántas páginas hay.",
		},
		size: {
			description: "Tamaño de los botones.",
		},
		label: {
			description: "Cómo se llama el conjunto, para el lector de pantalla.",
		},
		siblings: {
			description: "Cuántos botones numerados se dibujan a cada lado de la página actual antes de un hueco.",
		},
		previousLabel: {
			description: "Cómo se llama el botón a la página anterior.",
		},
		nextLabel: {
			description: "Cómo se llama el botón a la página siguiente.",
		},
		pageLabel: {
			description: "Cómo se llama el campo de página, para el lector de pantalla.",
		},
		ofLabel: {
			description: "La palabra entre el número de página y cuántas hay.",
		},
		disabled: {
			description: "Apagado: no se puede pulsar ni escribir nada.",
		},
	},
	presets: {
		default: "Por defecto",
		explicit: "Escribir el número",
		numbered: "Un botón por página",
		fewPages: "Pocas páginas",
		disabled: "Desactivado",
	},
	events: {
		change: "La página ha cambiado.",
	},
};
