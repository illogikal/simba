// <side-nav> in es. Keys follow side-nav.en.ts; tools/docs-registry.ts assembles them.
export default {
	demo: {
		overview: "Resumen",
		reports: "Informes",
		settings: "Ajustes",
		recent: "Recientes",
		all: "Todo",
		daily: "Diario",
		weekly: "Semanal",
	},
	name: "Navegación lateral",
	description:
		"La lista de páginas al lado de una aplicación. Las filas se escriben como hijos: cada una un enlace a una página o un encabezado sobre un grupo de ellas.",
	props: {
		multiLevel: {
			description: "Las filas pueden contener filas propias, dibujadas con sangría debajo.",
		},
		hasIcon: {
			description: "Cada fila reserva sitio para un icono, para que las palabras queden alineadas.",
		},
		label: {
			description: "Para qué es la lista entera; se lee como su nombre.",
		},
		value: {
			description: "Qué fila es la página actual, comparada con el valor o el enlace de cada fila.",
		},
		disabled: {
			description: "Ninguna fila se puede pulsar.",
		},
	},
	presets: {
		default: "Predeterminado",
		icons: "Con iconos",
		multiLevel: "Grupos y encabezados",
		disabled: "Deshabilitado",
	},
	slots: {
		default: "Las filas: un SideNavItem cada una, con etiqueta y enlace o valor, o un encabezado con filas dentro.",
	},
	events: {
		select: "Se pulsó una fila, con su valor, sus palabras y su enlace.",
	},
};
