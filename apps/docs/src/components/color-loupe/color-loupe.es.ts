// <color-loupe> in es. Keys follow color-loupe.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Lupa de color",
	description:
		"La burbuja que sube por encima de un tirador arrastrado para mostrar el color bajo el dedo, que si no taparía justo lo que se está eligiendo.",
	props: {
		color: {
			description: "El color con el que se rellena la burbuja.",
		},
		open: {
			description: "La burbuja está arriba. Los componentes de color la suben mientras se arrastra.",
		},
		disabled: {
			description: "El control al que pertenece no se puede usar.",
		},
		flipped: {
			description:
				"Dada la vuelta, colgando bajo el tirador. Cerca del borde superior de la ventana, si no, se dibujaría fuera.",
		},
	},
	presets: {
		default: "Arriba",
		closed: "Abajo",
		flipped: "Dada la vuelta",
	},
};
