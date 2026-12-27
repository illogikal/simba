// <checkbox> in es. Keys follow checkbox.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Casilla",
	description:
		"Una casilla que está marcada, sin marcar, o en medio. Las palabras de al lado forman parte del control: al pulsarlas se marca.",
	props: {
		label: {
			description: "Las palabras junto a la casilla.",
		},
		hideLabel: {
			description:
				"El rótulo se lee pero no se dibuja, para una casilla cuyo sentido se ve por dónde está, como la de la cabecera de una columna.",
		},
		size: {
			description: "Tamaño de la casilla y de sus palabras.",
		},
		checked: {
			description: "La casilla está marcada.",
		},
		indeterminate: {
			description:
				"Ni una cosa ni la otra: la raya que lleva una casilla madre cuando solo algunas de las suyas están marcadas.",
		},
		emphasized: {
			description: "La marca acentuada, cuando la elección pesa.",
		},
		readOnly: {
			description: "Se ve y se lee, pero no se cambia. A diferencia de deshabilitada, sigue en el orden de tabulación.",
		},
		disabled: {
			description: "La casilla no se puede marcar y el teclado la salta.",
		},
		name: {
			description: "El nombre con el que la enviaría un formulario.",
		},
		value: {
			description: "El valor que enviaría un formulario cuando está marcada.",
		},
		validation: {
			description: "Si lo que hay en el campo se ha comprobado, y cómo salió.",
		},
		fullWidth: {
			description: "Ocupa toda la columna en la que está el campo, en vez de su propio ancho.",
		},
		helpText: {
			description: "El texto de debajo, para lo que la etiqueta no dice por sí sola.",
		},
		errorText: {
			description: "Lo que se pone ahí mientras el valor no es válido.",
		},
	},
	presets: {
		default: "Predeterminado",
		checked: "Marcada",
		indeterminate: "A medias",
		disabled: "Deshabilitada",
		valid: "Comprobado y correcto",
		invalid: "Comprobado y erróneo",
	},
};
