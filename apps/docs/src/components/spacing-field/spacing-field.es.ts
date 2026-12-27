// <spacing-field> in es. Keys follow spacing-field.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Campo de espaciado",
	description:
		"Una longitud que puede contener una variable. Un stepper solo admite un número, y la mayoría de las longitudes de una página con tema no son números sino nombres — así que esto es un campo de texto con la escala de espaciado detrás, y lo que se escribe se conserva.",
	props: {
		clearable: {
			description: "Dibuja la cruz que vacía el campo.",
		},
		value: {
			description:
				"La longitud, tal como se escribió o se eligió: `12px`, `0`, `auto`, `var(--spectrum-spacing-200)`. Nunca se reescribe por su valor resultante.",
		},
		label: {
			description: "Las palabras sobre el campo.",
		},
		placeholder: {
			description: "Se muestra mientras el campo está vacío.",
		},
		scale: {
			description:
				"Los tokens que ofrece la lista, uno por línea o separados por comas. Vacío significa la escala de espaciado de Spectrum.",
		},
		variables: {
			description:
				"Ofrecer también las variables que declara la propia página, limitadas a las que resultan en una longitud.",
		},
		size: {
			description: "Tamaño del campo y sus controles.",
		},
		quiet: {
			description: "Quita el borde del campo hasta que se usa.",
		},
		sideLabel: {
			description: "La etiqueta al lado del campo en vez de encima.",
		},
		fullWidth: {
			description: "El campo ocupa todo el contenedor.",
		},
		validation: {
			description: "Válido, no válido, o ninguno.",
		},
		helpText: {
			description: "Una línea bajo el campo.",
		},
		errorText: {
			description: "Sustituye al texto de ayuda mientras el campo no es válido.",
		},
		required: {
			description: "El formulario no se envía sin él.",
		},
		readOnly: {
			description: "Se muestra y se lee, pero no se cambia.",
		},
		disabled: {
			description: "El campo no se puede usar.",
		},
		name: {
			description: "El nombre con el que un formulario enviaría el valor.",
		},
		resolved: {
			description: "En qué resulta aquí la variable del campo. Lo escribe el componente.",
		},
		chain: {
			description: "Los nombres por los que pasa una variable hasta su valor. Lo escribe el componente.",
		},
		open: {
			description: "Si la lista está abierta.",
		},
	},
	presets: {
		default: "Predeterminado",
		aPlainLength: "Una longitud simple",
		pageVariables: "Variables de la página",
		sideLabel: "Etiqueta al lado",
		invalid: "No válido",
		disabled: "Deshabilitado",
	},
	events: {
		change: "La longitud cambió.",
		input: "Se está escribiendo la longitud.",
		open: "La lista se abrió o se cerró.",
	},
};
