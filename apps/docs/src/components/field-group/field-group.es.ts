// <field-group> in es. Keys follow field-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Grupo de campos",
	description:
		"Los campos que juntos responden a una pregunta, con un nombre encima y las palabras de debajo que dicen qué se espera, o qué salió mal.",
	props: {
		label: {
			description: "Para qué es todo el grupo.",
		},
		size: {
			description: "Tamaño de la etiqueta y de las palabras de debajo.",
		},
		horizontal: {
			description: "Los campos al lado en vez de apilados.",
		},
		sideLabel: {
			description: "El nombre junto a los campos en vez de encima.",
		},
		helpText: {
			description: "Las palabras bajo el grupo, que dicen qué se espera de él.",
		},
		errorText: {
			description: "Las palabras bajo el grupo mientras está mal, en lugar de la ayuda.",
		},
		validation: {
			description: "Si lo que tiene el grupo se ha comprobado, y cómo salió.",
		},
		required: {
			description: "Marca el grupo como uno que hay que responder.",
		},
		disabled: {
			description: "Todo el grupo queda fuera de uso.",
		},
	},
	presets: {
		default: "Por defecto",
		horizontal: "Al lado",
		sideLabel: "Nombre junto a los campos",
		invalid: "Comprobado y erróneo",
		required: "Obligatorio",
	},
	slots: {
		default: "Los campos del grupo.",
	},
	demo: {
		email: "Por correo",
		text: "Por mensaje de texto",
	},
};
