// <counter> in es. Keys follow counter.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Contador",
	description:
		"Un número que sube hasta su valor en lugar de aparecer ya puesto, para las cifras de un panel o para el número sobre el que gira una página.",
	props: {
		value: {
			description: "El número hasta el que cuenta. Si se vuelve a fijar, cuenta desde donde iba.",
		},
		from: {
			description: "El número por el que empieza, y al que vuelve cuando se cuenta de nuevo.",
		},
		shown: {
			description: "Por dónde va la cuenta. El tag lo escribe en cada fotograma.",
		},
		duration: {
			description: "Cuánto dura la cuenta, en milisegundos. Cero pone el número de una vez.",
		},
		decimals: {
			description: "Cuántos decimales se cuentan y se muestran.",
		},
		format: {
			description: "Cómo se escribe el número: llano, como dinero, como porcentaje o abreviado.",
		},
		currency: {
			description: "Qué moneda, con su código de tres letras, cuando el número es dinero.",
		},
		locale: {
			placeholder: "es-MX",
			description: "El idioma en que se escribe el número. Vacío es el del lector.",
		},
		prefix: {
			description: "Se pone delante del número.",
		},
		suffix: {
			description: "Se pone detrás del número.",
		},
		counting: {
			description: "Lo pone el contador mientras cuenta.",
		},
	},
	presets: {
		default: "Por defecto",
		money: "Dinero",
		compact: "Abreviado",
		slow: "Lento, con palabra",
	},
	events: {
		complete: "La cuenta llegó a su valor. El detalle lleva el valor.",
	},
};
