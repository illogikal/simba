// <dial> in es. Keys follow dial.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Mando",
	description:
		"Una rueda que gira tres cuartos de círculo, para un valor al que una página le deja poco sitio: un volumen, una mezcla, una velocidad.",
	props: {
		value: {
			description: "Hasta dónde está girado el mando.",
		},
		min: {
			description: "El valor en su extremo bajo.",
		},
		max: {
			description: "El valor en su extremo alto.",
		},
		step: {
			description: "Cuánto lo mueve un paso. Cero lo deja girar sin saltos.",
		},
		label: {
			placeholder: "Volumen",
			description: "Para qué es el mando.",
		},
		showValue: {
			description: "Mostrar el número junto a la etiqueta.",
		},
		size: {
			description: "Tamaño del mando.",
		},
		disabled: {
			description: "El mando no se puede girar y el teclado lo salta.",
		},
		validation: {
			description: "Si lo que hay en el campo se ha comprobado, y cómo salió.",
		},
		helpText: {
			description: "El texto de debajo, para lo que la etiqueta no dice por sí sola.",
		},
		errorText: {
			description: "Lo que se pone ahí mientras el valor no es válido.",
		},
		hideLabel: {
			description:
				"La etiqueta da nombre al dial para un lector de pantalla, pero no se muestra, como en el volumen de un reproductor.",
		},
		unit: {
			description: "Se escribe tras el número, se muestra y se lee: % hace que un volumen diga 80 %, no 80.",
		},
	},
	presets: {
		default: "Por defecto",
		withValue: "Con su valor",
		steps: "De cinco en cinco",
		small: "Pequeño",
		disabled: "Desactivado",
		invalid: "Comprobado y erróneo",
	},
	events: {
		input: "El mando se está girando. El detalle lleva el valor, su fracción y los dos extremos.",
		change: "Se soltó el mando. El detalle es el mismo que el de input.",
	},
};
