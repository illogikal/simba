// <tag-group> in es. Keys follow tag-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Grupo de etiquetas",
	description:
		"Varias etiquetas en fila, que pasan a la línea siguiente cuando se quedan sin sitio. El grupo es una sola parada de tabulación, las flechas se mueven entre las etiquetas y Retroceso quita una donde el grupo lo permite.",
	props: {
		invalid: {
			description:
				"Todas las etiquetas con el estilo de inválido de Spectrum, para una lista que el formulario rechazó entera. Las etiquetas escritas como hijas deciden por sí mismas.",
		},
		tags: {
			description: "Las etiquetas, una por línea o separadas por comas.",
		},
		label: {
			description: "De qué es el grupo; se lee junto a él.",
		},
		size: {
			description: "Tamaño de todas las etiquetas del grupo.",
		},
		removable: {
			description: "Da una cruz a cada etiqueta.",
		},
		selection: {
			description: "Si las etiquetas se pueden elegir, y cuántas a la vez.",
		},
		selected: {
			description: "Qué etiquetas están elegidas, con los mismos nombres que en tags.",
		},
		emphasized: {
			description: "Dibuja las etiquetas elegidas en el color de acento en vez de gris.",
		},
		disabled: {
			description: "Atenúa todo el grupo.",
		},
		active: {
			description: "En qué etiqueta están las flechas.",
		},
	},
	presets: {
		invalid: "No válido",
		default: "Predeterminado",
		removable: "Con cruces",
		picking: "Varios",
		oneAtATime: "Una a la vez",
		small: "Pequeñas",
		disabled: "Desactivado",
	},
	slots: {
		default: "Hijos `<Tag>`, en lugar de las palabras de tags.",
	},
	events: {
		change: "Al elegir o desmarcar una etiqueta, con todo lo elegido ahora.",
		remove: "Al pulsar la cruz de una etiqueta, con lo que queda.",
	},
};
