// <app-frame> in es. Keys follow app-frame.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Marco de aplicación",
	description:
		"El armazón de una aplicación: encabezado, navegación lateral, la página y, si los hay, un panel lateral y un pie, cada uno con el punto de referencia que espera un lector de pantalla. Cuando el marco, no la ventana, es estrecho, la navegación pasa a un panel que abre un botón de menú.",
	props: {
		stickyHeader: {
			description: "El encabezado se queda arriba al desplazarse, y la navegación a su lado.",
		},
		navWidth: {
			description: "El ancho de la navegación junto a la página: una longitud CSS o píxeles.",
		},
		asideWidth: {
			description: "El ancho del panel lateral, si lo hay.",
		},
		narrowAt: {
			description:
				"Por debajo de este ancho —el del marco— la navegación pasa a un panel que abre un botón de menú. Vacío: nunca.",
		},
		navOpen: {
			description: "El panel está abierto (solo en estrecho).",
		},
		contained: {
			description:
				"Llena lo que lo contiene en vez de la ventana, para una aplicación dentro de una página; el panel se desliza solo sobre el marco.",
		},
		navLabel: {
			description: "Cómo se llama la navegación; se lee como nombre del punto de referencia.",
		},
		menuLabel: {
			description: "Cómo se llama el botón de menú que la abre.",
		},
	},
	presets: {
		default: "Ancho",
		narrow: "Estrecho",
		narrowOpen: "Estrecho, menú abierto",
	},
	slots: {
		header: "Lo que va arriba: la marca, los controles de toda la aplicación.",
		nav: "La navegación lateral, normalmente un SideNav.",
		default: "La página.",
		aside: "Algo junto a la página: detalles, ayuda, actividad.",
		footer: "Lo que va abajo.",
	},
	demo: {
		aside: "Detalles del mensaje abierto",
		brand: "Simba Mail",
		sections: "Carpetas",
		inbox: "Recibidos",
		sent: "Enviados",
		drafts: "Borradores",
		page: "Aquí va la página.",
		footer: "Un pie de página",
	},
};
