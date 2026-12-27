// <color-slider> in de. Keys follow color-slider.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Farbregler",
	description:
		"Ein Teil einer Farbe auf einer Bahn: der Farbton, in dem eine Farbfläche gezeichnet wird, oder wie viel Farbe, wie hell oder wie deckend sie ist.",
	props: {
		channel: {
			description: "Welchen Teil der Farbe die Bahn durchläuft.",
		},
		color: {
			description:
				"Die Farbe, in beide Richtungen: Gesetzt bewegt sie das Element; wird das Element bewegt, wird sie neu geschrieben.",
		},
		hue: {
			description: "Der Farbton, auf dem die anderen Kanäle stehen. Die Farbtonbahn beachtet ihn nicht.",
		},
		vertical: {
			description: "Eine Spalte statt einer Zeile, wie ein Regler neben einer Farbfläche steht.",
		},
		length: {
			description: "Wie lang die Bahn gezeichnet wird, wie CSS es schreibt.",
		},
		disabled: {
			description: "Die Bahn lässt sich nicht ziehen und wird von der Tastatur übersprungen.",
		},
		x: {
			description: "Die erste Achse, auf der die Farbe gehalten wird: Sättigung in HSV, Chroma in OKLCH.",
		},
		y: {
			description: "Die zweite Achse: Hellwert in HSV, Helligkeit in OKLCH.",
		},
		alpha: {
			description: "Wie deckend die Farbe ist. Die Alpha-Bahn führt diese Achse von klar bis voll.",
		},
		colorSpace: {
			description:
				"In welchem Raum die Bahn arbeitet. Beide wahrnehmungsnahen Räume halten eine Zeile auf einer Helligkeit; OKHSV bleibt im Farbraum.",
		},
		format: {
			description: "Wie die gewählte Farbe geschrieben wird: hex, rgb(), hsl() oder oklch().",
		},
		colors: {
			placeholder: "#fee8d2, #cfa87a, #658bb2",
			description:
				"Eine Bahn aus den eigenen Farben der Seite statt einer Achse der Farbe: CSS-Farben durch Kommas getrennt, der Reihe nach durchlaufen.",
		},
		position: {
			description:
				"Wo der Griff auf einer eigenen Bahn sitzt, 0 bis 1. Die Kanäle halten ihre Stelle in der Farbe selbst.",
		},
		validation: {
			description: "Ob der Inhalt geprüft wurde – und wie es ausging.",
		},
		fullWidth: {
			description: "Füllt die Spalte, in der das Feld steht, statt seiner eigenen Breite.",
		},
		helpText: {
			description: "Der Text darunter, für das, was die Beschriftung allein nicht sagt.",
		},
		errorText: {
			description: "Was dort stattdessen steht, solange der Wert ungültig ist.",
		},
	},
	presets: {
		default: "Farbton",
		saturation: "Wie viel Farbe",
		alpha: "Wie deckend",
		oklch: "OKLCH-Helligkeit",
		okhsv: "OKHSV",
		vertical: "Stehend",
		disabled: "Deaktiviert",
		range: "Eine eigene Bahn",
		rangeOklch: "Eine Bahn, in OKLCH gemischt",
	},
};
