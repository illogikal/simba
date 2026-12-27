// <heading> in es. Keys follow heading.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Encabezado",
	description:
		"El título de una página o sección, en la escala tipográfica de Spectrum. El nivel del esquema sigue al tamaño si no se indica.",
	props: {
		color: {
			description:
				"Un color propio para el texto, cualquier color CSS, mediante el hook --mod-heading-font-color de Spectrum.",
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
			description: "Tamaño en la escala de encabezados de Spectrum, de XXS a XXXL.",
		},
		weight: {
			description: "El peso grueso o ligero de Spectrum; predeterminado es el suyo.",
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
		level: {
			description:
				"Qué encabezado es en el esquema de la página, de 1 a 6. 0 lo deduce del tamaño: de XL en adelante es 1, L es 2, M es 3, etc.",
		},
	},
	presets: {
		default: "Predeterminado",
		large: "Grande",
		heavy: "Grueso",
		light: "Ligero",
		serif: "Con remates",
		emphasized: "Enfatizado",
	},
	slots: {
		default: "Las palabras del encabezado.",
	},
};
