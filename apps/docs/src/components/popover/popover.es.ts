// <popover> in es. Keys follow popover.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Popover",
	description:
		"Una tarjeta que cuelga de algo y queda por encima de todo lo demás en la página. Los menús, listas y calendarios de la biblioteca son esto con otro contenido dentro.",
	props: {
		open: {
			description: "Si el popover está visible.",
		},
		placement: {
			description: "De qué lado de su ancla cuelga. Salta al lado opuesto cuando no hay sitio.",
		},
		alignment: {
			description: "Con qué borde del ancla se alinea, en el otro eje.",
		},
		tip: {
			description: "Dibujar el triangulito de Spectrum que apunta al ancla.",
		},
		card: {
			description:
				"Pintar una tarjeta alrededor del contenido. Desactivado para contenido que pinta la suya; entonces el popover es solo posición.",
		},
		gap: {
			description: "Espacio entre el ancla y el popover, en píxeles.",
		},
		matchWidth: {
			description: "Tomar exactamente el ancho del ancla, como una lista bajo su campo.",
		},
		minWidth: {
			description: "Nunca ser más estrecho que el ancla, como un menú bajo su botón.",
		},
		dismissable: {
			description: "Escape y un clic fuera lo cierran. Desactivado para un popover que cierra la propia página.",
		},
		label: {
			description:
				"Cómo se llama el popover, para un lector de pantalla, cuando es algo propio y no la lista de un campo.",
		},
	},
	presets: {
		default: "Predeterminado",
		withTip: "Con punta",
		beside: "Junto a su ancla",
		above: "Encima de su ancla",
	},
	slots: {
		default: "Lo que vaya dentro del popover.",
	},
	events: {
		open: "El popover se abrió o se cerró, por cualquier vía.",
		dismiss: "La persona lo cerró: Escape, un clic fuera o Tab.",
	},
	demo: {
		open: "Mostrar el popover",
		text: "Un popover admite cualquier cosa que una página quiera poner al lado de algo: unas palabras, un formulario, una lista.",
	},
};
