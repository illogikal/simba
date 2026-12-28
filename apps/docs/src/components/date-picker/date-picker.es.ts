// <date-picker> in es. Keys follow date-picker.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Selector de fecha",
	description:
		"Un campo con un calendario debajo, para un día o para un intervalo. Los días entran y salen como fechas llanas, sin hora ni zona que perder.",
	props: {
		withTime: {
			description:
				"Pide una hora además del día, en un campo de hora bajo el calendario. El campo muestra entonces ambos.",
		},
		time: {
			description: "La hora del día, como HH:MM en formato de 24 horas. Se muestra como la escribe quien lee.",
		},
		endTime: {
			description: "La hora del extremo final de un intervalo, como HH:MM.",
		},
		required: {
			description:
				"Hay que elegir un día. La etiqueta lleva el asterisco de Spectrum y el campo se anuncia como obligatorio.",
		},
		value: {
			placeholder: "2027-03-10",
			description: "El día elegido.",
		},
		end: {
			placeholder: "2027-03-17",
			description: "El otro extremo, cuando se elige un intervalo.",
		},
		range: {
			description: "Elegir dos días en lugar de uno.",
		},
		month: {
			description: "Qué mes enseña el calendario.",
		},
		cursor: {
			description: "El día en que están las flechas.",
		},
		today: {
			description: "Cuál es el día de hoy. El tag lo pone al montarse.",
		},
		min: {
			placeholder: "2027-01-01",
			description: "El primer día que se puede elegir.",
		},
		max: {
			placeholder: "2027-12-31",
			description: "El último día que se puede elegir.",
		},
		locale: {
			placeholder: "es-MX",
			description: "El idioma del mes, los días de la semana y el campo. Vacío es el del lector.",
		},
		label: {
			placeholder: "Empieza",
			description: "Para qué es el campo.",
		},
		placeholder: {
			placeholder: "Elige un día",
			description: "Lo que dice el campo vacío.",
		},
		size: {
			description: "Tamaño del campo.",
		},
		quiet: {
			description: "Deja el borde en una sola línea debajo.",
		},
		disabled: {
			description: "El campo no se puede usar y el teclado lo salta.",
		},
		readOnly: {
			description: "El día se puede leer, pero no cambiar.",
		},
		open: {
			description: "El calendario está abierto.",
		},
		validation: {
			description: "Si lo que hay en el campo se ha comprobado, y cómo salió.",
		},
		fullWidth: {
			description: "Ocupa toda la columna en la que está el campo, en vez de su propio ancho.",
		},
		pickingEnd: {
			description: "Si el próximo día elegido es el otro extremo del intervalo en vez de su principio.",
		},
		hovered: {
			description:
				"El día sobre el que está el puntero mientras falta el otro extremo del intervalo; muestra por adelantado lo que tomaría una pulsación.",
		},
		disabledDays: {
			description: "Días dentro de los límites que aun así no se pueden elegir — los ya ocupados.",
		},
		multiple: {
			description: "No es para un campo: elegir varios días sueltos es cosa del calendario.",
		},
		values: {
			description: "Todos los días elegidos, que solo usa un calendario de varios días.",
		},
		helpText: {
			description: "El texto de debajo, para lo que la etiqueta no dice por sí sola.",
		},
		errorText: {
			description: "Lo que se pone ahí mientras el valor no es válido.",
		},
	},
	presets: {
		dateTime: "Días y horas",
		required: "Obligatorio",
		default: "Por defecto",
		range: "Un intervalo",
		bounded: "Dentro de un mes",
		german: "En alemán",
		quiet: "Discreto",
		invalid: "Comprobado y erróneo",
	},
	events: {
		change:
			"Se eligió un día. El detalle lleva el día y, en un intervalo, su otro extremo. Con hora, el detalle también lleva las horas, y los campos de hora también lo envían.",
		open: "El calendario se abrió o se cerró.",
	},
	slots: {
		contextualHelp:
			"Una ContextualHelp (la ⓘ) que aparece tras la etiqueta, fuera de ella, para que su botón no se lea como parte del nombre del campo.",
	},
};
