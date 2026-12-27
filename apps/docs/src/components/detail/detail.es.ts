// <detail> in es. Keys follow detail.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Detalle",
	description: "Las versalitas de Spectrum: la etiqueta sobre un grupo, o cuándo pasó algo.",
	props: {
		color: {
			description:
				"Un color propio para el texto, cualquier color CSS, mediante el hook --mod-detail-font-color de Spectrum.",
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
			description: "Tamaño en la escala de detalle de Spectrum, de S a XL.",
		},
		light: {
			description: "El peso más ligero de Spectrum para un detalle.",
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
		light: "Ligero",
		serif: "Con remates",
	},
	slots: {
		default: "Las palabras del detalle.",
	},
};
