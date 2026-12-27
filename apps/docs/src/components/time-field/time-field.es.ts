// <time-field> in es. Keys follow time-field.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Campo de hora",
	description:
		"Una hora del día, escrita o elegida. Acepta la hora como la escribe la gente — 14:30, 2pm, 9h30 —, la muestra a la manera de quien lee y envía HH:MM en formato de 24 horas.",
	props: {
		value: {
			description: "La hora que envía un formulario: HH:MM en formato de 24 horas, o vacío.",
		},
		text: {
			description: "Lo que hay en el campo mientras se escribe. Lo escribe el componente.",
		},
		label: {
			description: "Las palabras sobre el campo.",
		},
		placeholder: {
			description: "Se muestra mientras el campo está vacío.",
		},
		locale: {
			description: "El idioma en que se escribe la hora. Vacío es el de quien lee.",
		},
		min: {
			description: "La hora más temprana, como HH:MM. La lista empieza ahí y una hora anterior no es válida.",
		},
		max: {
			description: "La hora más tardía, como HH:MM. Si es anterior a min, el intervalo pasa de la medianoche.",
		},
		step: {
			description: "Minutos entre las horas de la lista, y cuánto mueven la hora las flechas.",
		},
		size: {
			description: "Tamaño del campo y de sus controles.",
		},
		quiet: {
			description: "Quita el borde del campo hasta que se usa.",
		},
		sideLabel: {
			description: "La etiqueta al lado del campo en vez de encima.",
		},
		fullWidth: {
			description: "El campo ocupa todo su contenedor.",
		},
		clearable: {
			description: "Una cruz al final del campo que lo vacía.",
		},
		validation: {
			description:
				"Válido, no válido o ninguno. Un texto que no es una hora, o una hora fuera de min y max, no es válido diga esto lo que diga.",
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
			description: "El nombre con el que un formulario envía la hora, como HH:MM.",
		},
		open: {
			description: "Si la lista está abierta.",
		},
	},
	presets: {
		default: "Predeterminado",
		officeHours: "Horario de oficina, cada 15 minutos",
		german: "En alemán",
		open: "Abierto",
		sideLabel: "Etiqueta al lado",
		invalid: "No válido",
		disabled: "Deshabilitado",
	},
	events: {
		change:
			"Se fijó una hora: elegida, alcanzada con las flechas o escrita y dejada. El detalle lleva el valor y el texto.",
		input: "Se está escribiendo la hora.",
		open: "La lista se abrió o se cerró.",
	},
};
