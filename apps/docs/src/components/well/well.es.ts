// <well> in es. Keys follow well.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Pozo",
	description:
		"Un marco discreto que separa algo de la página que lo rodea: un ejemplo de código, una vista previa, un reproductor.",
	props: {
		padding: {
			description:
				"Cuánto espacio deja el marco alrededor de su contenido. Ninguno es para contenido que trae el suyo.",
		},
		label: {
			description:
				"Qué es el contenido enmarcado, leído como una región con nombre. Vacío deja el marco como decoración.",
		},
	},
	presets: {
		default: "Predeterminado",
		noPadding: "Sin relleno",
		region: "Una región con nombre",
	},
	slots: {
		default: "Lo que enmarca el pozo.",
	},
	demo: {
		text: "En un pozo cabe cualquier cosa: un ejemplo de código, una vista previa, un reproductor.",
	},
};
