// <color-wheel> in de. Keys follow color-wheel.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Farbrad",
	description:
		"Der Ring, der einen Farbton wählt, mit Platz in der Mitte für eine Farbfläche, die den Rest wählt. Zusammen ergeben sie eine ganze Farbauswahl.",
	props: {
		color: {
			description:
				"Die Farbe, in beide Richtungen: Gesetzt bewegt sie das Element; wird das Element bewegt, wird sie neu geschrieben.",
		},
		hue: {
			description: "Wo der Griff auf dem Ring sitzt, 0 bis 360.",
		},
		size: {
			description: "Wie breit das ganze Rad gezeichnet wird, wie CSS es schreibt.",
		},
		thickness: {
			description: "Wie dick der Ring ist. Was in der Mitte bleibt, ist für eine Farbfläche.",
		},
		disabled: {
			description: "Der Ring lässt sich nicht ziehen und wird von der Tastatur übersprungen.",
		},
		withArea: {
			description:
				"Setzt eine Farbfläche in das Loch in der Mitte. Eine Einstellung dieser Vorschau, keine der Komponente: Eine App verschachtelt sie selbst.",
		},
		colorSpace: {
			description: "In welchem Raum der Ring gezeichnet wird. Beide wahrnehmungsnahen Räume halten eine Helligkeit.",
		},
		format: {
			description: "Wie die gewählte Farbe geschrieben wird: hex, rgb(), hsl() oder oklch().",
		},
		validation: {
			description: "Ob der Inhalt geprüft wurde – und wie es ausging.",
		},
		helpText: {
			description: "Der Text darunter, für das, was die Beschriftung allein nicht sagt.",
		},
		errorText: {
			description: "Was dort stattdessen steht, solange der Wert ungültig ist.",
		},
	},
	presets: {
		default: "Standard",
		withArea: "Mit Farbfläche",
		oklch: "OKLCH",
		okhsv: "OKHSV",
		thick: "Dickerer Ring",
		disabled: "Deaktiviert",
	},
	slots: {
		default: "Was im Loch in der Mitte sitzt, meist eine Farbfläche.",
	},
};
