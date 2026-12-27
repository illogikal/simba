// <meter> in es. Keys follow meter.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Medidor",
	description:
		"Una barra que muestra cuánto queda o cuánto se ha usado de algo —almacenamiento, una cuota, una batería— en un color que dice si eso está bien.",
	props: {
		ownColor: {
			description:
				"Un color propio de la página para el relleno, en lugar del de la variante. Si el color significa algo, usa una variante.",
		},
		label: {
			description: "Qué se está midiendo. Sin eso es una barra ilegible.",
		},
		value: {
			description: "Hasta dónde se llena la barra, entre el mínimo y el máximo.",
		},
		min: {
			description: "El número en el que la barra está vacía.",
		},
		max: {
			description: "El número en el que la barra está llena.",
		},
		variant: {
			description: "Qué significa el número: nada en concreto, queda de sobra, va justo, o se acabó.",
		},
		size: {
			description: "Qué grosor tiene la barra.",
		},
		showValue: {
			description: "Dibujar lo avanzado al final de la línea de la etiqueta.",
		},
		valueLabel: {
			description: "El texto del valor cuando un porcentaje no es lo que el número significa.",
		},
		sideLabel: {
			description: "Poner la etiqueta al lado de la barra en vez de encima.",
		},
		fullWidth: {
			description: "Estirar la barra a todo el ancho disponible, en vez del ancho fijo de Spectrum.",
		},
		staticWhite: {
			description: "Blanco diga lo que diga el tema, para imágenes o paneles de color.",
		},
	},
	presets: {
		ownColor: "Un color propio",
		default: "Por defecto",
		gettingTight: "Va justo",
		full: "Se acabó",
		plenty: "De sobra",
		small: "Pequeño, etiqueta al lado",
		acrossTheRow: "A todo lo ancho",
	},
	slots: {
		default: "El texto de la etiqueta, cuando no se pasa como `label`.",
	},
};
