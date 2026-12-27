// <box> in es. Keys follow box.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Box",
	description:
		"Una superficie sobre la que poner cosas: una de las capas de fondo de Spectrum, con espacio interior y, normalmente, un borde. Card añade título y acciones; Well es el marco hundido.",
	props: {
		layer: {
			description:
				"Qué fondo de Spectrum la pinta: la página (base), un panel sobre ella (1), algo sobre eso (2) o ninguno.",
		},
		padding: {
			description: "Espacio interior: un número de Spectrum o cualquier valor de espaciado CSS.",
		},
		bordered: {
			description: "Una línea alrededor del borde, en el gris de las tarjetas de Spectrum.",
		},
		radius: {
			description: "Lo redondeadas que son las esquinas.",
		},
		label: {
			description:
				"Lo que contiene la caja; se lee como nombre de una región a la que puede saltar un lector de pantalla.",
		},
	},
	slots: {
		default: "Lo que contiene la caja.",
	},
	presets: {
		default: "Panel",
		layer2: "Sobre un panel",
		elevated: "Elevada",
		region: "Región con nombre",
	},
	demo: {
		text: "Sobre una caja puede ir cualquier cosa.",
	},
};
