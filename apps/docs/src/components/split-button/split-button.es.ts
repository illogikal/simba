// <split-button> in es. Keys follow split-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	demo: {
		acted: "Guardado",
		copy: "Guardar una copia",
		template: "Guardar como plantilla",
		export: "Exportar como PDF",
	},
	name: "Botón dividido",
	description:
		"Un botón que hace lo habitual, unido a otro más pequeño que abre el resto. Dos botones en vez de uno con dos tareas: se espera que la mitad principal actúe, no que abra una lista.",
	props: {
		label: {
			description: "Lo que dice la mitad principal, y lo que hace.",
		},
		icon: {
			description: "Nombre de un icono de flujo de trabajo, antes de las palabras de la mitad principal.",
		},
		variant: {
			description: "Color y significado, el mismo conjunto que tiene el botón.",
		},
		treatment: {
			description: "Relleno o con contorno, como en el botón.",
		},
		size: {
			description: "Tamaño de ambas mitades.",
		},
		side: {
			description: "En qué extremo queda el chevron.",
		},
		open: {
			description: "Si la lista está desplegada.",
		},
		disabled: {
			description: "No se puede pulsar ninguna de las dos mitades.",
		},
		actionDisabled: {
			description:
				"La mitad principal está apagada mientras la lista sigue disponible: una página sin nada que hacer por defecto pero con mucho que elegir.",
		},
		menuLabel: {
			description: "Cómo se llama la mitad del chevron para un lector de pantalla.",
		},
	},
	presets: {
		default: "Predeterminado",
		secondary: "Secundario, con contorno",
		left: "Chevron a la izquierda",
		actionOff: "Mitad principal apagada",
		disabled: "Deshabilitado",
	},
	slots: {
		default: "Lo que abre el chevron: un Menu o cualquier otra cosa.",
	},
	events: {
		action: "Se pulsó la mitad principal.",
		select: "Se eligió una fila de la lista; la lista se cierra tras ello.",
		open: "La lista se abrió o se cerró.",
	},
};
