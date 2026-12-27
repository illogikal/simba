// <tree-view> in es. Keys follow tree-view.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Vista de árbol",
	description:
		"Carpetas y su contenido, una fila cada uno, que se abren y cierran en su sitio: la barra lateral de un explorador de archivos, un panel de capas, un índice. Una sola parada de tabulación; las flechas recorren las filas, derecha e izquierda abren y cierran.",
	props: {
		items: {
			description:
				"Las filas, cada una con label y quizá value, icon, thumbnail, disabled y children. Una fila superior marcada con heading es un título de sección.",
		},
		size: {
			description: "Tamaño de las filas.",
		},
		variant: {
			description: "Filas de borde a borde, como mosaicos separados o con una miniatura antes de la etiqueta.",
		},
		quiet: {
			description: "Sin fondo en las filas hasta que se pasa por encima o se seleccionan.",
		},
		selection: {
			description: "Ninguna, una fila cada vez o varias.",
		},
		selected: {
			description: "Las claves de las filas seleccionadas.",
		},
		expanded: {
			description: "Las claves de las carpetas abiertas.",
		},
		label: {
			description: "Cómo se llama el árbol para los lectores de pantalla.",
		},
	},
	presets: {
		default: "Predeterminado",
		quiet: "Discreta",
		detached: "Separada",
		thumbnail: "Miniaturas",
		multiple: "Varias seleccionadas",
		small: "Pequeña",
		large: "Grande",
	},
	events: {
		select: "Se seleccionó una fila; el detail trae su clave y las claves ahora seleccionadas.",
		toggle: "Una carpeta se abrió o cerró; el detail trae su clave y open.",
	},
	demo: {
		projects: "Proyectos",
		archive: "Archivo",
		music: "Música",
	},
};
