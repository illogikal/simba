// <help-text> in es. Keys follow help-text.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Texto de ayuda",
	description: "Las palabras bajo un campo: lo que se espera de la persona, o qué falla en lo que ha escrito.",
	props: {
		label: {
			description: "Lo que dice.",
		},
		variant: {
			description: "Gris para una pista, rojo para un error.",
		},
		size: {
			description: "Tamaño del texto, a juego con el campo de encima.",
		},
		icon: {
			description: "Dibujar el aviso delante del texto. Solo en el rojo.",
		},
		disabled: {
			description: "Atenuado, para un campo apagado.",
		},
	},
	presets: {
		default: "Por defecto",
		error: "Qué ha fallado",
		large: "Grande",
		disabled: "Desactivado",
	},
	slots: {
		default: "Las palabras, cuando no se pasan como `label`.",
	},
};
