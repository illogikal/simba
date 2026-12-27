// <typography> in es. Keys follow typography.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Tipografía",
	description:
		"Un bloque de títulos, párrafos, detalles y código con el espaciado de Spectrum entre ellos. Estos controles ajustan las cuatro etiquetas a la vez; cada una toma lo que tiene, y el código muestra cada una.",
	props: {
		lang: {
			description:
				"El idioma del texto. Spectrum usa sus tipografías y tamaños CJK para chino, japonés y coreano, y los suyos para árabe y hebreo. Vacío lo deja a la página. El campo sugiere los idiomas de esta documentación; se puede escribir cualquier código.",
		},
		parts: {
			description:
				"Cuáles de las cuatro mostrar: Detalle, Título, Cuerpo y Código se activan o desactivan por separado; al principio, las cuatro.",
		},
		text: {
			description: "El texto que muestra cada etiqueta. Vacío, cada una muestra el suyo.",
		},
		size: {
			description: "El tamaño para las cuatro. Una etiqueta sin ese tamaño toma el más cercano.",
		},
		color: {
			description: "Un color para el texto de las cuatro, mediante el hook font-color de cada una.",
		},
		serif: {
			description: "La serifa de Spectrum, en todas menos Code.",
		},
		emphasized: {
			description: "Enfatizado: cursiva en escrituras latinas.",
		},
		strong: {
			description: "Fuerte: un peso mayor.",
		},
		light: {
			description: "El peso ligero de un título y de un detalle. Cuerpo y código no lo tienen.",
		},
		inline: {
			description: "Cada una en la línea del texto que la rodea.",
		},
		pre: {
			description: "El código como un bloque que conserva sus saltos de línea.",
		},
		noMargin: {
			description: "Sin el espaciado del bloque entre ellas.",
		},
	},
	presets: {
		default: "Predeterminado",
		large: "Extragrande",
		serif: "Con serifa",
		colored: "Color de acento, fuerte",
		inline: "En línea, sin márgenes",
		japanese: "Japonés",
	},
	slots: {
		default: "Títulos, cuerpos, detalles y código.",
	},
	demo: {
		detail: "Cuenta",
		heading: "Facturación y facturas",
		body: "Tu plan se renueva el primer día de cada mes. Puedes cambiarlo o cancelarlo en cualquier momento.",
		code: "plan.renew()  # el primer día de cada mes",
	},
};
