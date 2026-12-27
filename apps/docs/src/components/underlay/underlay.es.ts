// <underlay> in es. Keys follow underlay.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Capa inferior",
	description:
		"La capa oscurecida detrás de una superposición que construye la propia página. Modal, Dialog y Drawer usan el fondo del navegador.",
	props: {
		open: {
			description:
				"Si se muestra. Aparece y desaparece con un fundido y solo acepta pulsaciones mientras está abierta.",
		},
		contained: {
			description: "Oscurece su contenedor posicionado en vez de toda la ventana.",
		},
	},
	presets: {
		default: "Abierta",
		shut: "Cerrada",
	},
	events: {
		press: "Se pulsó, que es como una página cierra la superposición encima.",
	},
	demo: {
		text: "El panel bajo la capa. Pulse la zona oscurecida para cerrarla.",
	},
};
