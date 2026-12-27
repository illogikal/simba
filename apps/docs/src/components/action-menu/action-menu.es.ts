// <action-menu> in es. Keys follow action-menu.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Menú de acciones",
	description:
		"Un botón que abre un menú breve de cosas por hacer. Las filas son sus hijos; al elegir una se indica cuál y el menú se cierra.",
	props: {
		placement: {
			description: "En qué lado del botón se abre el menú. Si no hay sitio, pasa al lado contrario.",
		},
		tip: {
			description: "Añade al menú un pequeño triángulo que apunta al botón.",
		},
		size: {
			description: "Tamaño del botón y de las filas.",
		},
		label: {
			description: "Qué hace el botón. Lleva un icono y ninguna palabra, así que sin esto no dice nada.",
		},
		icon: {
			description: "El icono del botón. Los tres puntos son lo que lleva un menú de acciones casi en todas partes.",
		},
		alignment: {
			description: "Con qué borde del botón se alinea el menú.",
		},
		quiet: {
			description: "Quita el fondo del botón hasta que el puntero pasa por encima.",
		},
		disabled: {
			description: "El botón no se puede pulsar y el menú no se puede abrir.",
		},
		open: {
			description: "Si el menú está a la vista. Cerrarlo de cualquier otra forma vuelve aquí.",
		},
	},
	presets: {
		default: "Predeterminado",
		open: "Abierto",
		quiet: "Discreto",
		disabled: "Deshabilitado",
		tip: "Con punta",
	},
	demo: {
		rename: "Cambiar nombre",
		duplicate: "Duplicar",
		sortName: "Ordenar por nombre",
		sortDate: "Ordenar por fecha",
		rulers: "Mostrar reglas",
		delete: "Eliminar",
	},
	slots: {
		default: "Las filas, como hijos `<ActionMenuItem>`.",
	},
};
