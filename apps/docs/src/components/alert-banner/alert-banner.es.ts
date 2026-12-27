// <alert-banner> in es. Keys follow alert-banner.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Banner de alerta",
	description:
		"Una barra en lo alto de una página o un panel con algo que afecta a toda la app, como una conexión perdida o una sesión que termina, y quizá una cosa que hacer al respecto. Un mensaje sobre una parte de la página es una alerta en línea, y uno que viene y va, un Toast.",
	props: {
		variant: {
			description:
				"Neutra, información, positiva, advertencia o negativa. Positiva y advertencia son de simba, sobre los colores positivo y de aviso de Spectrum; advertencia es texto oscuro sobre naranja.",
		},
		text: {
			description: "El mensaje. Los hijos lo sustituyen.",
		},
		actionLabel: {
			description: "La única cosa que hacer al respecto, como botón de contorno al final. Vacío es ninguno.",
		},
		dismissable: {
			description:
				"Un botón de cierre tras un separador. Desactívalo para un banner que debe quedarse hasta que desaparezca su causa.",
		},
		closeLabel: {
			description: "Cómo se llama el botón de cierre para los lectores de pantalla.",
		},
		open: {
			description: "Si se muestra. El botón de cierre lo cierra.",
		},
	},
	presets: {
		default: "Predeterminado",
		info: "Información",
		positive: "Positiva",
		warning: "Advertencia",
		negative: "Negativa",
		fixed: "No descartable",
	},
	events: {
		action: "Se pulsó su botón.",
		close: "Se pulsó su botón de cierre y se cerró.",
	},
	slots: {
		default: "El mensaje, en lugar de text.",
	},
};
