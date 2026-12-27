// <color-field-group> in es. Keys follow color-field-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Grupo de campos de color",
	description:
		"Una lista de colores, un campo por fila, que se puede ampliar, recortar y reordenar. El valor es la misma lista separada por comas que toma un grupo de muestras.",
	props: {
		colors: {
			description: "Los colores, uno por línea o separados por comas.",
		},
		label: {
			description: "Las palabras sobre todo el grupo.",
		},
		addLabel: {
			description: "Lo que dice el botón del final.",
		},
		helpText: {
			description: "Lo que la página dice debajo.",
		},
		size: {
			description: "El tamaño de las filas.",
		},
		compact: {
			description: "Una fila con solo la muestra y el texto, para listas largas.",
		},
		colorSpace: {
			description: "El espacio en el que trabajan las filas.",
		},
		format: {
			description: "Cómo se escribe cada color.",
		},
		alpha: {
			description: "Permite que los colores sean translúcidos.",
		},
		spacePicker: {
			description: "Permite cambiar el espacio desde cada selector.",
		},
		variables: {
			description: "Permite que una fila contenga una variable CSS en vez de un color propio.",
		},
		maxColors: {
			description: "Cuántas filas puede haber. Cero es sin límite.",
		},
		disabled: {
			description: "Desactiva todo el grupo.",
		},
		readOnly: {
			description: "Muestra los colores sin dejar cambiarlos.",
		},
		dragging: {
			description: "Qué fila se está arrastrando. Se calcula, no se establece.",
		},
		dropAt: {
			description: "Dónde caería esa fila. Se calcula, no se establece.",
		},
	},
	events: {
		change: "Cambió un color, se añadió o quitó una fila, o cambió el orden.",
	},
	presets: {
		default: "Predeterminado",
		compact: "Compacto",
		empty: "Vacío",
		max: "Hasta un límite",
		variables: "Del tema",
		helpText: "Con texto de ayuda",
		readOnly: "Solo lectura",
		disabled: "Desactivado",
	},
};
