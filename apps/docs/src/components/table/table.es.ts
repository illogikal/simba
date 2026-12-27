// <table> in es. Keys follow table.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Tabla",
	description:
		"Columnas de valores, con una cabecera que se puede ordenar, filas que se pueden marcar y filas que se abren para mostrar más debajo. Una columna se ordena como se lee, o con una función que le da la página.",
	props: {
		columns: {
			description: "Las columnas, escritas una tras otra como 'clave=Nombre'.",
		},
		rows: {
			description:
				"Las filas, una por línea, con las celdas separadas por una barra. Una línea que empieza por > es el detalle de la fila anterior.",
		},
		label: {
			description: "De qué es la tabla; se lee junto a ella.",
		},
		size: {
			description: "Tamaño del texto de la tabla.",
		},
		density: {
			description: "Cuánto miden de alto las filas. Compacta cabe más en pantalla; amplia se lee mejor de lado a lado.",
		},
		quiet: {
			description: "Sin contorno alrededor de toda la tabla, para una que ya está dentro de su propio panel.",
		},
		emphasized: {
			description: "Dibuja las filas marcadas en el color de acento en vez de gris.",
		},
		striped: {
			description: "Sombrea una de cada dos filas, para seguir fácilmente una fila ancha a lo largo de la tabla.",
		},
		plain: {
			description:
				"Una tabla de datos para leer, no una cuadrícula para trabajar: un lector de pantalla oye una tabla con celdas y encabezados de fila, no una cuadrícula que espera flechas y marcas. Ordenar sigue funcionando; marcar filas no.",
		},
		sortable: {
			description:
				"Permite ordenar las columnas: pulsar la cabecera de una columna ordena las filas por ella, y pulsarla otra vez invierte el orden. Con las claves de algunas columnas (`sortable='name, size'`) solo esas ordenan; las demás cabeceras quedan simples.",
		},
		sortRows: {
			description:
				"Si la tabla reordena sus propias filas al ordenar. Desactívalo para una página que las ordena ella misma, en un servidor por ejemplo, y solo quiere saber qué columna y en qué sentido.",
		},
		sortColumn: {
			description: "Qué columna está ordenada, por su clave.",
		},
		sortDirection: {
			description: "En qué sentido está ordenada esa columna.",
		},
		selection: {
			description: "Si las filas se pueden marcar, y cuántas a la vez.",
		},
		selected: {
			description: "Qué filas están marcadas, por sus claves.",
		},
		expandable: {
			description: "Permite que las filas se abran debajo para su detalle.",
		},
		expanded: {
			description: "Qué filas están abiertas, por sus claves.",
		},
		stickyHeader: {
			description:
				"Mantiene la cabecera en su sitio mientras el cuerpo se desplaza. Necesita una altura dentro de la cual desplazarse.",
		},
		maxHeight: {
			description: "Cuánto puede crecer la tabla antes de desplazarse. 0 es tan alta como quiera.",
		},
	},
	presets: {
		default: "Predeterminado",
		sortable: "Columnas ordenables",
		picking: "Filas marcables",
		expandable: "Filas que se abren",
		sticky: "Cabecera fija",
		striped: "Filas alternas",
		plain: "Una tabla para leer",
		compact: "Compacta y discreta",
		spacious: "Amplia",
	},
	slots: {
		default: "Hijos `<TableRow>` y `<TableCell>`, en lugar de las filas de rows.",
	},
	events: {
		sort: "Al pulsar la cabecera de una columna, con la columna y el sentido actual.",
		change: "Al marcar o desmarcar una fila, con todas las filas marcadas ahora.",
		expand: "Al abrir o cerrar una fila, con todas las filas abiertas ahora.",
	},
};
