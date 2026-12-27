// <cycle-button> in de. Keys follow cycle-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Wechselschalter",
	description:
		"Ein Knopf, der mit jedem Druck einen Schritt durch eine kurze Liste von Zuständen geht: Abspielen und Pause, Raster und Liste, an und aus.",
	props: {
		states: {
			placeholder: "play,pause",
			description: "Die Zustände, durch Kommas getrennt.",
		},
		icons: {
			placeholder: "Play,Pause",
			description: "Das Symbol für jeden Zustand, in derselben Reihenfolge.",
		},
		labels: {
			placeholder: "Play,Pause",
			description: "Wie die Zustände heißen. Ohne sie stehen ihre eigenen Namen dort.",
		},
		index: {
			description: "In welchem Zustand er gerade ist.",
		},
		size: {
			description: "Größe des Knopfs.",
		},
		quiet: {
			description: "Lässt den Hintergrund weg, bis die Schaltfläche überfahren wird. Standardmäßig an.",
		},
		emphasized: {
			description: "Zeichnet ihn in der Akzentfarbe statt in Grau.",
		},
		hideLabel: {
			description: "Nur das Symbol zeigen; der Name bleibt für Screenreader.",
		},
		disabled: {
			description: "Der Knopf lässt sich nicht drücken und wird von der Tastatur übersprungen.",
		},
		indeterminate: {
			description:
				"Kein Zustand: der Strich, den ein Knopf trägt, wenn das Geschaltete halb an ist. Der nächste Druck legt ihn fest.",
		},
		variant: {
			description:
				"Gefärbt liest die Zustände als Aussage: grün im ersten, rot im letzten, gelb solange halb an. Ein leiser Knopf trägt die Farbe auf Symbol und Text.",
		},
	},
	presets: {
		default: "Standard",
		play: "Abspielen und Pause",
		views: "Drei Ansichten",
		emphasized: "Betont",
		colored: "Nach Zustand gefärbt",
		coloredQuiet: "Gefärbt, leise, mit Beschriftung",
		mixed: "Halb an",
	},
	events: {
		change: "Der Knopf ist weitergegangen. Das Detail trägt Zustand, Index und Namen.",
	},
};
