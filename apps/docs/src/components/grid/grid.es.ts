// <grid> in es. Keys follow grid.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Grid",
	description:
		"Coloca sus hijos en columnas: un número fijo, tantas como quepan o las que tú midas. Puede apilarse en una sola columna cuando él, no la ventana, se queda sin espacio.",
	props: {
		columns: {
			description:
				"Cuántas columnas ('3'), 'auto' para tantas como quepan con minItemWidth, o las propias columnas ('2fr 1fr').",
		},
		minItemWidth: {
			description: "El ancho mínimo de una columna cuando columns es 'auto': una longitud CSS o píxeles.",
		},
		gap: {
			description: "El espacio entre celdas, como en Flex.",
		},
		rowGap: {
			description: "El espacio entre filas, si difiere de gap.",
		},
		align: {
			description: "Cómo se alinean las celdas en sus filas.",
		},
		stackBelow: {
			description:
				"Por debajo de este ancho —el suyo, no el de la ventana— pasa a una sola columna. Una longitud CSS o píxeles.",
		},
		list: {
			description: "Los hijos son los elementos de una lista, que un lector de pantalla cuenta.",
		},
		label: {
			description: "Cómo se llama la cuadrícula o la lista; se lee como su nombre.",
		},
	},
	slots: {
		default: "Los hijos que se colocan en columnas.",
	},
	presets: {
		default: "Tantas como quepan",
		three: "Tres columnas",
		split: "División que se apila",
		sidebar: "Fija y flexible",
	},
};
