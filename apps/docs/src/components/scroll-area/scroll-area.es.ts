// <scroll-area> in es. Keys follow scroll-area.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Área de desplazamiento",
	description:
		"Una caja que se desplaza por sí sola y no arrastra la página. Con nombre, es una región con su propia parada de Tab, para que el teclado también pueda desplazarla.",
	props: {
		direction: {
			description: "En qué sentido se desplaza.",
		},
		maxHeight: {
			description: "Lo máximo que crece antes de desplazarse: una longitud CSS o píxeles.",
		},
		label: {
			description: "Lo que contiene; se lee como nombre de una región. Con nombre, tiene parada de Tab.",
		},
		contain: {
			description: "Un desplazamiento que llega al final no sigue con la página de detrás.",
		},
	},
	presets: {
		default: "Hacia abajo",
		horizontal: "De lado",
	},
	slots: {
		default: "Lo que se desplaza.",
	},
	demo: {
		row: "Fila %{n}",
	},
};
