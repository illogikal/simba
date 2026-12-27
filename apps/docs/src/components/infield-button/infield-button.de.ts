// <infield-button> in de. Keys follow infield-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Feldschaltfläche",
	description:
		"Die Schaltfläche am Ende eines Feldes: der Pfeil, der eine Liste öffnet, die beiden Hälften eines Zählers, das Auge, das ein Passwort zeigt.",
	props: {
		icon: {
			description: "Welches Workflow-Symbol gezeichnet wird.",
		},
		label: {
			description: "Was sie tut, für alle, die das Symbol nicht sehen.",
		},
		position: {
			description:
				"An welcher Kante des Feldes sie sitzt — diese Kante bleibt eckig. Oben und unten sind die beiden Hälften eines Zählers; allein stehend bleiben alle vier Ecken rund.",
		},
		size: {
			description: "Größe der Schaltfläche, passend zum Feld.",
		},
		quiet: {
			description: "Hintergrund und Naht weglassen, nur das Symbol auf dem Feld.",
		},
		controls: {
			description: "Die id des zugehörigen Feldes, für Screenreader.",
			placeholder: "die id des Feldes, auf dem sie sitzt",
		},
		disabled: {
			description: "Abgeschaltet: kein Zeiger, keine Tastatur, kein Druck.",
		},
	},
	presets: {
		standalone: "Für sich allein",
		onTheLeft: "Links",
		default: "Standard",
		stepperUp: "Halber Zähler",
		quiet: "Leise",
		large: "Groß",
		disabled: "Abgeschaltet",
	},
	events: {
		click: "Die Schaltfläche wurde gedrückt.",
	},
};
