// <alert-dialog> in es. Keys follow alert-dialog.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Diálogo de alerta",
	description:
		"Una pregunta o advertencia que la página espera, como «¿Eliminar 3 archivos?», con unas palabras al respecto y hasta tres botones. Escape la cancela; un clic en la página oscurecida no hace nada. Desde el código, confirm() pregunta y espera la respuesta.",
	props: {
		variant: {
			description:
				"El tipo de Spectrum: confirmación (un botón de acento), información, advertencia y error (un botón de contorno; advertencia y error con un símbolo) o destructiva (un botón rojo, y el foco empieza en Cancelar).",
		},
		heading: {
			description: "La pregunta, que nombra el diálogo para los lectores de pantalla.",
		},
		content: {
			description: "El texto bajo el título, que lo describe para los lectores de pantalla. Los hijos lo sustituyen.",
		},
		primaryLabel: {
			description: "La respuesta que pide el diálogo: la última y la más destacada.",
		},
		secondaryLabel: {
			description: "Una segunda respuesta, antes de la principal. Vacío es ninguna.",
		},
		cancelLabel: {
			description: "La salida sin responder, la primera. Vacío es ninguna.",
		},
		dismissOnEscape: {
			description: "Escape lo cancela. Desactívalo para uno que debe responderse con un botón.",
		},
		open: {
			description: "Si se muestra. Cada botón lo cierra.",
		},
	},
	presets: {
		default: "Confirmación",
		information: "Información",
		warning: "Advertencia",
		error: "Error",
		destructive: "Destructiva",
	},
	events: {
		primary: "Se pulsó el botón principal.",
		secondary: "Se pulsó el botón secundario.",
		cancel: "Se pulsó Cancelar o Escape.",
		close: "Se cerró; el answer del detail es primary, secondary o cancel.",
	},
	slots: {
		default: "El texto bajo el título, en lugar de content.",
	},
	demo: {
		open: "Abrir el diálogo",
		ask: "Preguntar con confirm()",
		answer: "La respuesta:",
	},
};
