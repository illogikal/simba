// <color-area> in de. Keys follow color-area.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Farbfläche",
	description:
		"Das Quadrat, das wählt, wie viel Farbe da ist und wie hell sie ist; der Farbton kommt von einem Regler oder einem Rad daneben.",
	props: {
		color: {
			description:
				"Die Farbe, in beide Richtungen: Gesetzt bewegt sie das Element; wird das Element bewegt, wird sie neu geschrieben.",
		},
		hue: {
			description: "Der Farbton, in dem das Quadrat gezeichnet wird, 0 bis 360. Ein Regler oder Rad setzt ihn.",
		},
		size: {
			description: "Wie breit und hoch das Quadrat gezeichnet wird, wie CSS es schreibt.",
		},
		disabled: {
			description: "Das Quadrat lässt sich nicht ziehen und wird von der Tastatur übersprungen.",
		},
		x: {
			description: "Quer über das Quadrat: wie viel Farbe. Sättigung in HSV, Chroma in OKLCH.",
		},
		y: {
			description: "Nach oben: wie hell. Hellwert in HSV, Helligkeit in OKLCH.",
		},
		alpha: {
			description: "Wie deckend die gewählte Farbe ist. Sie zeigt sich über dem Schachbrett des Griffs.",
		},
		colorSpace: {
			description:
				"In welchem Raum das Quadrat arbeitet. OKLCH hält eine Zeile auf einer Helligkeit; OKHSV ebenso, ohne Ecke außerhalb des Farbraums.",
		},
		format: {
			description: "Wie die gewählte Farbe geschrieben wird: hex, rgb(), hsl() oder oklch().",
		},
		mode: {
			description:
				"Welche zwei Dinge das Quadrat wählt. Die Regenbogen-Modi führen alle Farbtöne quer hindurch, sodass es den Farbton ohne Rad daneben wählt.",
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
		oklch: "OKLCH",
		okhsv: "OKHSV",
		muted: "Eine gedämpfte Farbe",
		disabled: "Deaktiviert",
		rainbow: "Regenbogen",
		rainbowSaturation: "Regenbogen nach Stärke",
		rainbowOklch: "Regenbogen in OKLCH",
	},
};
