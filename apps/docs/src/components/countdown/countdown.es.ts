// <countdown> in es. Keys follow countdown.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Cuenta atrás",
	description:
		"Cuánto falta para un momento, unidad a unidad: los días para un lanzamiento, los minutos para el saque — o cuánto hace que ocurrió.",
	props: {
		to: {
			placeholder: "2027-01-01T00:00:00Z",
			description: "El momento al que cuenta, como fecha y hora.",
		},
		units: {
			placeholder: "days,hours,minutes,seconds",
			description: "Qué unidades se muestran, separadas por comas. Lo que sobra por encima de la mayor se suma a ella.",
		},
		now: {
			description: "El reloj. El tag escribe aquí la hora en cada tictac.",
		},
		interval: {
			description: "Cada cuánto hace tictac, en milisegundos.",
		},
		countUp: {
			description: "Pasado el momento, seguir contando cuánto hace que fue.",
		},
		agoWord: {
			description: "La palabra tras los números una vez pasado el momento («3 días atrás»).",
		},
		pad: {
			description: "Rellenar cada número a dos cifras.",
		},
		labels: {
			description: "Mostrar la unidad debajo de cada número.",
		},
		locale: {
			placeholder: "es-MX",
			description: "El idioma de los nombres de las unidades. Vacío es el del lector.",
		},
		running: {
			description: "El reloj corre. Apágalo para dejar los números quietos.",
		},
	},
	presets: {
		default: "Por defecto",
		short: "Horas, minutos, segundos",
		long: "Años y meses",
		bare: "Solo números",
	},
	events: {
		finish: "Llegó el momento. El detalle lleva el momento contado.",
	},
};
