// <stepper> in es. Keys follow stepper.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Paso numérico",
	description:
		"Un número con dos botoncitos que lo recorren. Para una cifra que se ajusta a toques — copias, plazas, un nivel de zoom — más que una que se escribe de cero.",
	props: {
		value: {
			description: "El número en sí. Venga de donde venga, cae en un paso y dentro de sus límites.",
		},
		min: {
			description: "Lo más bajo que llega.",
		},
		max: {
			description: "Lo más alto que llega.",
		},
		step: {
			description:
				"Cuánto mueve una pulsación o una tecla de flecha. Admite fracciones: `0.25` cuenta de cuarto en cuarto.",
		},
		label: {
			description: "Para qué es el número, escrito sobre el campo.",
		},
		size: {
			description: "Tamaño del campo y de sus botones.",
		},
		quiet: {
			description: "Sin borde hasta que se pasa el puntero o recibe el teclado.",
		},
		autoWidth: {
			description: "El campo solo es tan ancho como su número, en vez de un ancho fijo.",
		},
		typable: {
			description: "El número también se puede escribir. Desactivado, los botones son la única forma de moverlo.",
		},
		disabled: {
			description: "El número no se puede leer ni cambiar.",
		},
		readOnly: {
			description: "El número se puede leer pero no cambiar.",
		},
		validation: {
			description: "Si lo que hay en el campo es válido, inválido o aún sin juzgar.",
		},
		helpText: {
			description: "Las palabras bajo el campo: lo que se espera.",
		},
		errorText: {
			description: "Las palabras bajo el campo mientras es inválido, en lugar del texto de ayuda.",
		},
		name: {
			description: "Con qué nombre enviaría el número un formulario.",
		},
	},
	presets: {
		default: "Predeterminado",
		quiet: "Discreto",
		fractions: "De cuarto en cuarto",
		buttonsOnly: "Solo botones",
		invalid: "Inválido",
		disabled: "Deshabilitado",
	},
	events: {
		change: "El número se movió, por pulsación, tecla o escritura.",
	},
	slots: {
		contextualHelp:
			"Una ContextualHelp (la ⓘ) que aparece tras la etiqueta, fuera de ella, para que su botón no se lea como parte del nombre del campo.",
	},
};
