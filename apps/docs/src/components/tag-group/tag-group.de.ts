// <tag-group> in de. Keys follow tag-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Tag-Gruppe",
	description:
		"Mehrere Tags in einer Reihe, die bei Platzmangel in die nächste Zeile umbrechen. Die Gruppe ist ein Tabstopp, die Pfeiltasten wechseln zwischen den Tags darin, und die Rücktaste entfernt eines, wo die Gruppe das erlaubt.",
	props: {
		invalid: {
			description:
				"Jedes Tag im ungültigen Stil von Spectrum, für eine Liste, die das Formular als Ganzes abgelehnt hat. Als Kinder geschriebene Tags entscheiden selbst.",
		},
		tags: {
			description: "Die Tags, eines pro Zeile oder durch Kommas getrennt.",
		},
		label: {
			description: "Worum es in der Gruppe geht; wird mit vorgelesen.",
		},
		size: {
			description: "Größe aller Tags in der Gruppe.",
		},
		removable: {
			description: "Gibt jedem Tag ein Kreuz.",
		},
		selection: {
			description: "Ob Tags ausgewählt werden können und wie viele auf einmal.",
		},
		selected: {
			description: "Welche Tags ausgewählt sind, mit denselben Namen wie in tags.",
		},
		emphasized: {
			description: "Stellt ausgewählte Tags in der Akzentfarbe statt in Grau dar.",
		},
		disabled: {
			description: "Graut die ganze Gruppe aus.",
		},
		active: {
			description: "Auf welchem Tag die Pfeiltasten stehen.",
		},
	},
	presets: {
		invalid: "Ungültig",
		default: "Standard",
		removable: "Mit Kreuzen",
		picking: "Mehrere",
		oneAtATime: "Eines auf einmal",
		small: "Klein",
		disabled: "Deaktiviert",
	},
	slots: {
		default: "`<Tag>`-Kinder anstelle der Wörter in tags.",
	},
	events: {
		change: "Wenn ein Tag aus- oder abgewählt wird, mit allem, was jetzt ausgewählt ist.",
		remove: "Wenn das Kreuz eines Tags gedrückt wird, mit dem, was übrig bleibt.",
	},
};
