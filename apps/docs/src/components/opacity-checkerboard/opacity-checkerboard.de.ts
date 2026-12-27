// <opacity-checkerboard> in de. Keys follow opacity-checkerboard.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Transparenz-Schachbrett",
	description:
		"Spectrums graue Quadrate hinter allem, was transparent ist, damit sich transparent von Weiß unterscheiden lässt.",
	props: {
		position: {
			description:
				"Wo die Quadrate beginnen, als CSS-Hintergrundposition. Zwei Schachbretter nebeneinander passen zusammen, wenn sie sie teilen. Leer ist links oben.",
		},
		size: {
			description: "Die Seitenlänge eines Quadrats, als CSS-Länge. Leer ist die von Spectrum.",
		},
	},
	presets: {
		default: "Standard",
		small: "Kleine Quadrate",
		shifted: "Verschoben",
	},
	slots: {
		default: "Was über dem Muster liegt.",
	},
	demo: {
		leaf: "Ein freigestelltes Blatt",
	},
};
