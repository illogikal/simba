// <close-button> in es. Keys follow close-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Botón de cerrar",
	description:
		"La cruz que descarta algo: un diálogo, un aviso, una barra de acciones. No lleva texto, así que se lee su etiqueta en su lugar.",
	props: {
		size: {
			description: "Tamaño del botón, acorde con aquello en lo que se encuentra.",
		},
		static: {
			description: "Fija los colores para un fondo de color o una fotografía, donde los del tema no se leerían.",
		},
		disabled: {
			description: "Deja el botón fuera de uso, para el puntero y el teclado.",
		},
		label: {
			description:
				"El nombre accesible. El botón no muestra texto, así que esto es todo lo que tiene un lector de pantalla.",
		},
	},
	presets: {
		default: "Predeterminado",
		small: "Pequeño",
		staticWhite: "Sobre fondo oscuro",
		staticBlack: "Sobre fondo claro",
		disabled: "Deshabilitado",
	},
	events: {
		click: "Se pulsó el botón.",
	},
};
