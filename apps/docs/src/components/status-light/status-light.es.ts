// <status-light> in es. Keys follow status-light.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Indicador de estado",
	description:
		"Un punto de color con palabras al lado, para el estado de algo: una compilación, un servicio, un documento. Las palabras son el estado; el color las repite.",
	props: {
		ownColor: {
			description:
				"Un color propio de la página para el punto, en lugar del de la variante. El estado lo siguen diciendo las palabras.",
		},
		label: {
			description: "El estado, en palabras. Sin ellas, a quien no distingue el verde del rojo no le dice nada.",
		},
		variant: {
			description:
				"Color y significado. Los seis primeros se leen como significado; el resto son colores para distinguir categorías.",
		},
		size: {
			description: "Tamaño del punto y de sus palabras.",
		},
		disabled: {
			description: "Aquello que describe no está en juego.",
		},
		live: {
			description: "Anunciar el estado cuando cambia. Desactivado para un indicador que es solo parte de la página.",
		},
	},
	presets: {
		ownColor: "Un color propio",
		default: "Predeterminado",
		positive: "Positivo",
		notice: "Aviso",
		negative: "Negativo",
		color: "Uno de los colores",
		disabled: "Deshabilitado",
	},
	slots: {
		default: "Las palabras, en lugar de la propiedad `label`.",
	},
};
