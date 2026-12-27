// <tabs> in es. Keys follow tabs.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Pestañas",
	description: "Una tira con los nombres de los paneles de una misma cosa, con uno abierto y una línea debajo.",
	props: {
		selected: {
			description: "Qué pestaña está abierta, por su clave. Vacío abre la primera que se pueda abrir.",
		},
		orientation: {
			description:
				"Hacia dónde va la tira y de qué lado queda la línea. Desbordamiento pone las pestañas en un selector, para un espacio estrecho.",
		},
		size: {
			description: "Tamaño de los nombres de la tira.",
		},
		quiet: {
			description: "Sin fondo ni separador, para pestañas dentro de algo que ya tiene bordes.",
		},
		compact: {
			description: "Más apretada, para una tira en un panel o una barra de herramientas.",
		},
		emphasized: {
			description:
				"El color de acento en la línea y en la pestaña abierta, para la navegación principal de una página.",
		},
		label: {
			description: "Para qué es la tira, para quien se la encuentre sola.",
		},
		followFocus: {
			description:
				"Llegar a una pestaña con las flechas la abre. Apagado, mover el foco solo mueve el foco, que es lo que conviene cuando abrir un panel cuesta algo.",
		},
	},
	presets: {
		overflow: "Desbordamiento",
		default: "Por defecto",
		emphasized: "Destacada",
		quiet: "Discreta",
		vertical: "A un lado",
		compact: "Compacta",
	},
	slots: {
		default: "Las pestañas.",
	},
	events: {
		change: "Se abrió otra pestaña. El detalle lleva su clave.",
	},
	demo: {
		overview: "Resumen",
		usage: "Uso",
		billing: "Facturación",
	},
};
