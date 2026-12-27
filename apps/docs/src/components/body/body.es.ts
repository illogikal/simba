// <body> in es. Keys follow body.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Cuerpo",
	description: "Texto corrido en la escala tipográfica de Spectrum: un párrafo, una descripción, un mensaje.",
	props: {
		color: {
			description:
				"Un color propio para el texto, cualquier color CSS, mediante el hook --mod-body-font-color de Spectrum.",
		},
		inline: {
			description: "En la línea del texto que lo rodea, en lugar de un bloque propio.",
		},
		noMargin: {
			description: "Sin el espacio que Spectrum pone encima y debajo en un bloque Typography.",
		},
		text: {
			description: "Las palabras, cuando la etiqueta no tiene hijos propios.",
		},
		size: {
			description: "Tamaño en la escala de cuerpo de Spectrum, de XS a XXXL.",
		},
		serif: {
			description: "Con la tipografía con remates de Spectrum en vez de la de palo seco.",
		},
		strong: {
			description: "Más fuerte, como la variante strong de Spectrum.",
		},
		emphasized: {
			description: "Enfatizado: cursiva en escrituras latinas, más grueso en chino, japonés y coreano.",
		},
	},
	presets: {
		default: "Predeterminado",
		large: "Grande",
		serif: "Con remates",
		strong: "Fuerte",
		emphasized: "Enfatizado",
	},
	slots: {
		default: "Las palabras del párrafo.",
	},
};
