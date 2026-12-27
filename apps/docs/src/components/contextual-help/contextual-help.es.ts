// <contextual-help> in es. Keys follow contextual-help.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Ayuda contextual",
	description:
		"Un botón pequeño y discreto junto a un campo o un título que abre unas palabras sobre él y, quizá, un enlace al resto. Para una o dos frases: un formulario, o algo que rellenar, necesita su propio Popover.",
	props: {
		icon: {
			description: "Información, para algo que conviene saber del elemento de al lado, o ayuda, para cómo usarlo.",
		},
		heading: {
			description: "El título en lo alto de la tarjeta, que también la nombra para los lectores de pantalla.",
		},
		body: {
			description: "El texto bajo el título. Los hijos lo sustituyen, para más de una o dos frases.",
		},
		linkLabel: {
			description: "El texto de un enlace al final, hacia donde está todo.",
		},
		linkHref: {
			description: "Adónde lleva ese enlace. El enlace solo aparece con los dos.",
		},
		placement: {
			description: "En qué lado del botón se abre la tarjeta.",
		},
		alignment: {
			description: "Dónde se alinea la tarjeta a lo largo de ese lado.",
		},
		label: {
			description:
				"Cómo se llama el botón para los lectores de pantalla. Vacío es «Información» o «Ayuda», según el icono.",
		},
		open: {
			description: "Si la tarjeta se muestra. Escape o un clic fuera la cierra.",
		},
	},
	presets: {
		default: "Predeterminado",
		open: "Abierta",
		withLink: "Con enlace",
		above: "Encima",
	},
	events: {
		open: "La tarjeta se abrió o se cerró; detail es true cuando se abrió.",
	},
	slots: {
		default: "El texto bajo el título, en lugar de body.",
	},
	demo: {
		label: "Permisos",
	},
};
