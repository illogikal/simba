// <miller-columns> in es. Keys follow miller-columns.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Columnas Miller",
	description:
		"Un árbol recorrido de lado: cada columna lista lo que contiene la fila elegida en la anterior, así que todo el camino queda a la vista.",
	props: {
		items: {
			description: "El árbol: filas con filas debajo.",
		},
		path: {
			description: "Qué fila está elegida en cada columna, desde la izquierda. Se escribe según se camina.",
		},
		selected: {
			description:
				"Las filas marcadas, cuando es seleccionable. Marcar una carpeta marca todo lo que contiene, y la carpeta solo queda marcada cuando lo está todo.",
		},
		label: {
			description: "Cómo se llama el conjunto, para el lector de pantalla.",
		},
		selectable: {
			description: "Una marca en cada fila, para elegir varias cosas en vez de caminar hasta una.",
		},
		columnWidth: {
			description: "Qué ancho tiene cada columna.",
		},
		height: {
			description: "Qué altas son las columnas.",
		},
	},
	presets: {
		default: "Por defecto",
		selectable: "Con marcas",
		narrowColumns: "Columnas estrechas",
		tall: "Alto",
	},
	events: {
		choose: "Se ha elegido una fila, con su columna, su valor y el camino.",
		select: "Se ha marcado o desmarcado una fila.",
	},
	demo: {
		projects: "Proyectos",
		twentySix: "2026",
		twentyFive: "2025",
		music: "Música",
	},
};
