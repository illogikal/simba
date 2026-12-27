// <color-slider> in es. Keys follow color-slider.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Deslizante de color",
	description:
		"Una parte de un color a lo largo de una pista: el tono con el que se dibuja un área de color, o cuánto color, qué tan claro o qué tan opaco es.",
	props: {
		channel: {
			description: "Qué parte del color recorre la pista.",
		},
		color: {
			description:
				"El color, en ambos sentidos: al establecerlo el control se mueve ahí; al mover el control se reescribe.",
		},
		hue: {
			description: "El tono en el que se mantienen los demás canales. La pista de tono no lo usa.",
		},
		vertical: {
			description: "Una columna en vez de una fila, como va un deslizante junto a un área de color.",
		},
		length: {
			description: "Qué tan larga se dibuja la pista, como lo escribe CSS.",
		},
		disabled: {
			description: "La pista no se puede arrastrar y el teclado la salta.",
		},
		x: {
			description: "El primer eje en el que se mantiene el color: saturación en HSV, croma en OKLCH.",
		},
		y: {
			description: "El segundo eje: valor en HSV, luminosidad en OKLCH.",
		},
		alpha: {
			description: "Qué tan opaco es el color. La pista alfa lleva este eje de transparente a sólido.",
		},
		colorSpace: {
			description:
				"En qué espacio trabaja la pista. Los espacios perceptuales mantienen una fila en una misma claridad; OKHSV se queda dentro de la gama.",
		},
		format: {
			description: "Cómo se escribe el color al salir: hex, rgb(), hsl() u oklch().",
		},
		colors: {
			placeholder: "#fee8d2, #cfa87a, #658bb2",
			description:
				"Una pista con los colores de la propia página en vez de un eje del color: colores CSS separados por comas, recorridos en orden.",
		},
		position: {
			description:
				"Dónde está el tirador en una pista propia, de 0 a 1. Los canales guardan su posición en el color mismo.",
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
		default: "Tono",
		saturation: "Cuánto color",
		alpha: "Qué tan opaco",
		oklch: "Luminosidad OKLCH",
		okhsv: "OKHSV",
		vertical: "Vertical",
		disabled: "Desactivado",
		range: "Una pista propia",
		rangeOklch: "Una pista, mezclada en OKLCH",
	},
};
