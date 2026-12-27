// <radio> in es. Keys follow radio.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Grupo de opciones",
	description:
		"Un conjunto de botones de opción: una pregunta, una respuesta. El grupo guarda el valor y da a cada botón el mismo tamaño y tratamiento.",
	props: {
		label: {
			description: "Lo que pregunta el conjunto. Se lee como el nombre del grupo.",
		},
		value: {
			description: "El valor del botón elegido.",
		},
		horizontal: {
			description: "Los botones en fila en vez de uno debajo de otro.",
		},
		size: {
			description: "Tamaño de los botones y de sus palabras.",
		},
		emphasized: {
			description: "El punto acentuado que Spectrum usa cuando la elección pesa.",
		},
		validation: {
			description:
				"Si la página considera la respuesta buena o mala. Dibuja el anillo y lo comunica al lector de pantalla.",
		},
		readOnly: {
			description: "Visible, leído y no modificable. A diferencia de deshabilitado, sigue en el orden de tabulación.",
		},
		disabled: {
			description: "No se puede responder.",
		},
		required: {
			description: "Marca la pregunta como obligatoria.",
		},
		name: {
			description: "El nombre con el que se envía cada botón en un formulario. Si se deja vacío, el grupo inventa uno.",
		},
		sideLabel: {
			description: "La etiqueta al lado de los botones en vez de encima.",
		},
		helpText: {
			description: "Las palabras bajo el conjunto: lo que se espera.",
		},
		errorText: {
			description: "Las palabras bajo el conjunto mientras no es válido, en lugar del texto de ayuda.",
		},
	},
	presets: {
		default: "Predeterminado",
		horizontal: "En fila",
		emphasized: "Acentuado",
		invalid: "No válido",
		readOnly: "Solo lectura",
	},
	slots: {
		default: "Los botones: Radio, cada uno con su etiqueta y su valor.",
	},
	events: {
		change: "Se eligió un botón, con su valor.",
	},
	demo: {
		email: "Por correo",
		text: "Por SMS",
		none: "Nunca",
	},
};
