// <visually-hidden> in es. Keys follow visually-hidden.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Oculto visualmente",
	description:
		"Texto que lee un lector de pantalla y la página no muestra: el nombre de una columna de casillas, lo que hace un icono. Con focusable aparece al llegar con Tab, como un enlace para saltar.",
	props: {
		focusable: {
			description: "Visible mientras algo dentro tiene el foco del teclado: un enlace «Saltar al contenido».",
		},
	},
	slots: {
		default: "El texto o el enlace que se oculta.",
	},
	presets: {
		default: "Texto oculto",
		skipLink: "Enlace para saltar",
	},
	demo: {
		note: "Aquí no se ve nada, pero un lector de pantalla lee «Tres mensajes nuevos».",
		hidden: "Tres mensajes nuevos",
		tab: "Pulsa Tab: el enlace de abajo aparece mientras tiene el foco.",
		skip: "Saltar al contenido",
	},
};
