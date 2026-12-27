// <button-group> in es. Keys follow button-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Grupo de botones",
	description:
		"Los botones con los que termina un diálogo, un formulario o una tarjeta: los que van juntos y se leen como un conjunto.",
	props: {
		size: {
			description:
				"Tamaño de los botones del grupo. S también reduce los huecos entre ellos; M deja a cada botón su propio tamaño.",
		},
		vertical: {
			description: "Apila los botones en una columna, todos tan anchos como el más ancho.",
		},
		alignment: {
			description: "Dónde quedan los botones cuando el grupo tiene más sitio del que necesita.",
		},
		label: {
			description: "Para qué son los botones, leído antes de ellos.",
		},
	},
	presets: {
		default: "Predeterminado",
		vertical: "Vertical",
		end: "Alineado al final",
		compact: "Compacto",
		large: "Grande",
	},
	slots: {
		default: "Los botones.",
	},
	demo: {
		save: "Guardar",
		cancel: "Cancelar",
	},
};
