// <menu> in es. Keys follow menu.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Menú",
	description:
		"La lista que se abre desde un botón, un selector o un campo: cosas que hacer, o cosas entre las que elegir. Solo la lista: abrirla y colocarla son de quien la contiene.",
	props: {
		label: {
			description: "Cómo se llama el menú entero, para el lector de pantalla.",
		},
		size: {
			description: "Tamaño de las filas y su texto.",
		},
		role: {
			description: "Para qué es el menú: cosas que hacer, cosas que elegir, o un grupo dentro de uno de esos.",
		},
		selection: {
			description: "Cuántas filas pueden estar elegidas a la vez. «none» es un menú de acciones.",
		},
		roving: {
			description: "Las flechas mueven el foco de fila en fila. Desactívalo si el foco vive en otro sitio.",
		},
	},
	presets: {
		default: "Por defecto",
		settings: "Ajustes que se marcan",
		options: "Opciones para elegir",
		large: "Grande",
	},
	slots: {
		default: "Las filas: MenuItem, MenuSection y MenuDivider.",
	},
	events: {
		select: "Se ha elegido una fila, con su valor y su texto.",
	},
	demo: {
		rename: "Cambiar el nombre",
		duplicate: "Duplicar",
		export: "Exportar",
		exportKinds: "PNG, JPG o PDF",
		delete: "Eliminar",
	},
};
