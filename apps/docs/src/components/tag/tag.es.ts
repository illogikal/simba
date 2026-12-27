// <tag> in es. Keys follow tag.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Etiqueta",
	description:
		"Una cosa elegida o aplicada, dibujada como una ficha, con una marca opcional delante y una cruz para quitarla. Una etiqueta con cruz es una elección que se puede deshacer; una sin cruz es un rótulo.",
	props: {
		label: {
			description: "Las palabras de la etiqueta.",
		},
		size: {
			description: "Tamaño de la etiqueta.",
		},
		icon: {
			description: "Un icono de flujo de trabajo delante de las palabras.",
		},
		avatar: {
			description:
				"Una cara delante de las palabras, cuando la etiqueta representa a una persona. Muestra cara o símbolo, no ambos.",
		},
		removable: {
			description: "Pone una cruz al final. Solo avisa de que la etiqueta debe irse; no quita nada por sí misma.",
		},
		selected: {
			description: "La dibuja como elegida.",
		},
		emphasized: {
			description: "Dibuja una etiqueta elegida en el color de acento en vez de gris.",
		},
		invalid: {
			description: "Algo no va bien con esta: demasiadas, no permitida, no encontrada.",
		},
		disabled: {
			description: "La atenúa y no hace nada al pulsarla.",
		},
		value: {
			description:
				"Lo que representa, cuando las palabras mostradas no son la cosa misma. Es lo que sale con el evento remove.",
		},
		listRole: {
			description:
				"Qué es esta etiqueta dentro de la lista que la rodea. Una etiqueta suelta no tiene ninguna: 'listitem' fuera de una lista es una mentira que un verificador detecta.",
		},
		color: {
			description: "Cuál de los colores del Badge lleva esta etiqueta. `none` es la gris de siempre.",
		},
		soft: {
			description: "El mismo color contenido: un tinte detrás de las palabras en vez de debajo.",
		},
		ownColor: {
			description:
				"Un color propio de la página, como cualquier color CSS. Gana a `color` y también a `--mod-tag-color` puesto en una hoja de estilos.",
		},
	},
	presets: {
		default: "Predeterminado",
		removable: "Con cruz",
		icon: "Con icono",
		avatar: "Con cara",
		selected: "Elegida",
		invalid: "Algo no va bien",
		disabled: "Desactivada",
	},
	slots: {
		default: "Las palabras de la etiqueta, cuando no son texto plano.",
	},
	events: {
		remove: "Al pulsar la cruz, con lo que la etiqueta representa.",
	},
};
