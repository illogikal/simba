// <color-area> in es. Keys follow color-area.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Área de color",
	description:
		"El cuadrado que elige cuánto color hay y qué tan claro es; el tono viene de un control deslizante o de una rueda al lado.",
	props: {
		color: {
			description:
				"El color, en ambos sentidos: al establecerlo el control se mueve ahí; al mover el control se reescribe.",
		},
		hue: {
			description: "El tono con el que se dibuja el cuadrado, de 0 a 360. Lo fija un deslizante o una rueda.",
		},
		size: {
			description: "Qué tan ancho y alto se dibuja el cuadrado, como lo escribe CSS.",
		},
		disabled: {
			description: "El cuadrado no se puede arrastrar y el teclado lo salta.",
		},
		x: {
			description: "A lo ancho del cuadrado: cuánto color. Saturación en HSV, croma en OKLCH.",
		},
		y: {
			description: "Hacia arriba: qué tan claro. Valor en HSV, luminosidad en OKLCH.",
		},
		alpha: {
			description: "Qué tan opaco es el color elegido. Se ve sobre el damero del tirador.",
		},
		colorSpace: {
			description:
				"En qué espacio trabaja el cuadrado. OKLCH mantiene una fila en una misma claridad; OKHSV también, y sin esquina fuera de gama.",
		},
		format: {
			description: "Cómo se escribe el color al salir: hex, rgb(), hsl() u oklch().",
		},
		mode: {
			description:
				"Qué dos cosas elige el cuadrado. Los modos arcoíris recorren todos los tonos a lo ancho, así que elige el tono sin una rueda al lado.",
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
	},
	presets: {
		default: "Predeterminado",
		oklch: "OKLCH",
		okhsv: "OKHSV",
		muted: "Un color apagado",
		disabled: "Desactivado",
		rainbow: "Arcoíris",
		rainbowSaturation: "Arcoíris por intensidad",
		rainbowOklch: "Arcoíris en OKLCH",
	},
};
