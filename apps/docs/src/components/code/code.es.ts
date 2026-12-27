// <code> in es. Keys follow code.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Código",
	description: "Un nombre, un valor o una línea de código, en la tipografía de código de Spectrum.",
	props: {
		color: {
			description:
				"Un color propio para el texto, cualquier color CSS, mediante el hook --mod-code-font-color de Spectrum.",
		},
		inline: {
			description: "En la línea del texto que lo rodea, en lugar de un bloque propio.",
		},
		noMargin: {
			description: "Sin el espacio que Spectrum pone encima y debajo en un bloque Typography.",
		},
		pre: {
			description: "Un bloque de código que conserva saltos de línea y espacios, en un <pre>.",
		},
		text: {
			description: "Las palabras, cuando la etiqueta no tiene hijos propios.",
		},
		size: {
			description: "Tamaño en la escala de código de Spectrum, de XS a XL.",
		},
		strong: {
			description: "Más fuerte, como la variante strong de Spectrum.",
		},
		emphasized: {
			description: "Enfatizado: cursiva en escrituras latinas, más grueso en chino, japonés y coreano.",
		},
	},
	presets: {
		block: "Bloque de código",
		default: "Predeterminado",
		large: "Grande",
		strong: "Fuerte",
	},
	slots: {
		default: "El código.",
	},
};
