// <in-line-alert> in es. Keys follow in-line-alert.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Alerta en línea",
	description:
		"Un mensaje enmarcado dentro de la propia página, donde está aquello de lo que habla: ni encima como un diálogo, ni en una esquina como un aviso emergente.",
	props: {
		ownColor: {
			description: "Un color propio de la página para el borde y el icono, en lugar del de la variante.",
		},
		footerButtons: {
			description: "Poner dos botones propios bajo el texto, en lugar del botón de cerrar.",
		},
		header: {
			description: "La línea de arriba, en negrita.",
		},
		content: {
			description: "Lo que tiene que decir.",
		},
		variant: {
			description: "De qué trata: una noticia, algo que ha salido bien, algo a tener en cuenta o algo que ha fallado.",
		},
		live: {
			description: "Cómo se avisa al lector de pantalla. Déjalo en «none» si la alerta está desde el principio.",
		},
		dismissible: {
			description: "Dibujar bajo el texto un botón que quita la alerta.",
		},
		dismissLabel: {
			description: "Cómo se llama ese botón.",
		},
		dismissed: {
			description: "La alerta se ha quitado y ya no dibuja nada.",
		},
	},
	presets: {
		ownColor: "Un color propio",
		buttonsOfYourOwn: "Botones propios",
		default: "Por defecto",
		positive: "Ha ido bien",
		negative: "Ha ido mal",
		notice: "Conviene saberlo",
		dismissible: "Se puede cerrar",
	},
	demo: {
		later: "Ahora no",
		plans: "Ver los planes",
	},
	slots: {
		default: "Lo que tiene que decir, cuando no se pasa como `content`.",
		header: "La línea de arriba, cuando no se pasa como `header`.",
		footer: "Botones propios bajo el texto, en lugar del botón de cerrar.",
	},
	events: {
		dismiss: "La alerta se ha quitado con su botón.",
	},
};
