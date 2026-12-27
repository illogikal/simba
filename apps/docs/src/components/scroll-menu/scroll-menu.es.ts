// <scroll-menu> in es. Keys follow scroll-menu.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Menú de desplazamiento",
	description: "Una página larga junto a un menú de sus secciones, con la que se está leyendo marcada.",
	props: {
		sections: {
			description:
				"Las secciones: una clave, que es el id de la parte de la página a la que apunta, y cómo se llama en el menú.",
		},
		current: {
			description: "Qué sección está marcada, por clave. Vacío marca la primera.",
		},
		side: {
			description: "De qué lado del contenido va el menú. Una ventana estrecha lo pone arriba igualmente.",
		},
		menuWidth: {
			description: "Qué ancho tiene la columna del menú.",
		},
		label: {
			description: "Para qué es el menú, para quien se lo encuentre solo.",
		},
		offset: {
			description:
				"A qué distancia del borde superior del contenido una sección cuenta como la que se está leyendo. Una página con su propia cabecera querrá más o menos esa altura.",
		},
	},
	presets: {
		default: "Por defecto",
		end: "Menú al otro lado",
		wide: "Menú más ancho",
	},
	slots: {
		default: "El contenido, en secciones con ids que coinciden con las claves.",
	},
	events: {
		change: "Cambió la sección que se está leyendo. El detalle lleva su clave.",
		select: "Se eligió una sección en el menú.",
	},
	demo: {
		section1: "Introducción",
		section2: "Lo que aceptas",
		section3: "Qué hacemos con tus datos",
		section4: "Cómo contactarnos",
	},
};
