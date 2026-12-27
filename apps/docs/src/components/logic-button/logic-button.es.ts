// <logic-button> in es. Keys follow logic-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Botón lógico",
	description:
		"El Y o el O entre dos reglas de un constructor de consultas: al pulsarlo dices si deben cumplirse ambas o basta con una.",
	props: {
		operator: {
			description: "Cómo se unen las reglas de alrededor.",
		},
		label: {
			description: "Lo que dice. Vacío significa el nombre del operador en el idioma de la biblioteca.",
		},
		readOnly: {
			description: "Indica cómo se unen sin ser la forma de cambiarlo.",
		},
		disabled: {
			description: "Apagado: ni puntero, ni teclado, ni pulsación.",
		},
	},
	presets: {
		default: "Por defecto",
		or: "Cualquiera",
		readOnly: "Solo lectura",
		disabled: "Desactivado",
	},
	events: {
		change: "El operador ha cambiado al otro.",
	},
};
