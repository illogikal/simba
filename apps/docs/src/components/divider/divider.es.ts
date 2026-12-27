// <divider> in es. Keys follow divider.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Separador",
	description: "La raya que separa una parte de la página de la siguiente, con palabras en medio si le hacen falta.",
	props: {
		size: {
			description: "Lo grueso que es la raya.",
		},
		vertical: {
			description: "Va de pie, entre dos cosas puestas al lado.",
		},
		static: {
			description: "Mantiene su color sobre una imagen o un bloque de color, donde el de la página se perdería.",
		},
		label: {
			description:
				"Palabras en medio de la raya. Sin ellas la raya queda oculta al lector de pantalla, porque una línea no se lee en voz alta.",
		},
	},
	presets: {
		default: "Por defecto",
		large: "Grande",
		small: "Pequeño",
		labelled: "Con palabras en medio",
		vertical: "De pie",
	},
};
