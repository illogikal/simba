// <color-wheel> in es. Keys follow color-wheel.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Rueda de color",
	description:
		"El anillo que elige un tono, con sitio en el centro para un área de color que elija el resto. Juntos son un selector de color completo.",
	props: {
		color: {
			description:
				"El color, en ambos sentidos: al establecerlo el control se mueve ahí; al mover el control se reescribe.",
		},
		hue: {
			description: "Dónde está el tirador en el anillo, de 0 a 360.",
		},
		size: {
			description: "Qué tan ancha se dibuja la rueda entera, como lo escribe CSS.",
		},
		thickness: {
			description: "Qué tan grueso es el anillo. Lo que queda en el centro es para un área de color.",
		},
		disabled: {
			description: "El anillo no se puede arrastrar y el teclado lo salta.",
		},
		withArea: {
			description:
				"Pone un área de color en el hueco del centro. Un control de esta demo, no una propiedad de la rueda: una app la anida ella misma.",
		},
		colorSpace: {
			description: "En qué espacio se dibuja el anillo. Ambos espacios perceptuales mantienen una misma claridad.",
		},
		format: {
			description: "Cómo se escribe el color al salir: hex, rgb(), hsl() u oklch().",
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
		withArea: "Con área de color",
		oklch: "OKLCH",
		okhsv: "OKHSV",
		thick: "Anillo más grueso",
		disabled: "Desactivado",
	},
	slots: {
		default: "Lo que va en el hueco del centro, normalmente un área de color.",
	},
};
