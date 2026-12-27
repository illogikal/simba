// <swatch> in de. Keys follow swatch.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Farbfeld",
	description:
		"Eine Farbe oder ein Bild als kleiner Block zum Auswählen. Es ist eine Schaltfläche, denn eine Farbe zu wählen heißt etwas zu tun, und es nennt den Namen der Farbe, statt einem Screenreader ein namenloses Quadrat zu überlassen.",
	props: {
		color: {
			description: "Die gezeigte Farbe, in jeder Form, die CSS annimmt.",
		},
		image: {
			description:
				"Ein Bild statt einer Farbe, für ein Muster oder ein Foto. Ein Farbfeld zeigt das eine oder das andere.",
		},
		label: {
			description: "Wie die Farbe heißt; wird anstelle des Wertes vorgelesen.",
		},
		size: {
			description: "Größe des Farbfelds.",
		},
		shape: {
			description: "Ein Quadrat, oder ein Rechteck, wenn es als Zeile neben einem Namen steht.",
		},
		rounding: {
			description: "Wie rund die Ecken sind.",
		},
		border: {
			description:
				"Die Umrandung. Eine helle ist für dunkle Hintergründe, gar keine für ein Raster, in dem jede Kante ein weiteres Farbfeld ist.",
		},
		selected: {
			description: "Stellt es als ausgewählt dar.",
		},
		nothing: {
			description: "Gar keine Farbe; wird als Schrägstrich dargestellt.",
		},
		mixed: {
			description: "Mehrere Dinge sind ausgewählt und nicht alle haben dieselbe Farbe; wird als Strich dargestellt.",
		},
		disabled: {
			description: "Graut es aus und reagiert nicht auf Klicks.",
		},
		value: {
			description: "Wofür es steht, wenn die gezeigte Farbe nicht die Sache selbst ist.",
		},
	},
	presets: {
		default: "Standard",
		selected: "Ausgewählt",
		rectangle: "Rechteck",
		round: "Ganz rund",
		lightBorder: "Helle Umrandung",
		nothing: "Keine Farbe",
		mixed: "Mehrere Farben",
		disabled: "Deaktiviert",
	},
	events: {
		click: "Wenn es gedrückt wird, mit dem, wofür es steht.",
	},
};
