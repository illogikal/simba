// <swatch-group> in de. Keys follow swatch-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Farbfeldgruppe",
	description:
		"Mehrere Farbfelder in einem Raster, die bei Platzmangel in die nächste Zeile umbrechen. Die Gruppe ist ein Tabstopp, und die Pfeiltasten wechseln zwischen den Farbfeldern darin.",
	props: {
		colors: {
			description: "Die Farben, eine pro Zeile oder durch Kommas getrennt, in jeder Form, die CSS annimmt.",
		},
		label: {
			description: "Worum es in der Gruppe geht; wird mit vorgelesen.",
		},
		size: {
			description: "Größe aller Farbfelder in der Gruppe.",
		},
		density: {
			description:
				"Wie viel Platz dazwischen liegt. Ein enges Raster wirkt wie eine Farbfläche, ein weites wie einzelne Dinge zur Auswahl.",
		},
		selection: {
			description: "Ob Farben ausgewählt werden können und wie viele auf einmal.",
		},
		selected: {
			description: "Welche Farben ausgewählt sind, mit denselben Namen wie in colors.",
		},
		border: {
			description: "Die Umrandung aller Farbfelder der Gruppe.",
		},
		rounding: {
			description: "Wie rund die Ecken aller Farbfelder sind.",
		},
		disabled: {
			description: "Graut die ganze Gruppe aus.",
		},
		active: {
			description: "Auf welchem Farbfeld die Pfeiltasten stehen.",
		},
	},
	presets: {
		default: "Standard",
		picked: "Eine ausgewählt",
		compact: "Eng gepackt",
		multiple: "Mehrere",
		round: "Ganz rund",
		disabled: "Deaktiviert",
	},
	slots: {
		default: "`<Swatch>`-Kinder anstelle der Farben in colors.",
	},
	events: {
		change: "Wenn eine Farbe aus- oder abgewählt wird, mit allem, was jetzt ausgewählt ist.",
	},
};
