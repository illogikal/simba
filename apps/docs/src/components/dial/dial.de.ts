// <dial> in de. Keys follow dial.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Drehregler",
	description:
		"Ein Knopf, der sich über drei Viertel eines Kreises dreht – für einen Wert, für den eine Seite wenig Platz hat: Lautstärke, Mischung, Tempo.",
	props: {
		value: {
			description: "Worauf der Regler gedreht ist.",
		},
		min: {
			description: "Der Wert am unteren Ende.",
		},
		max: {
			description: "Der Wert am oberen Ende.",
		},
		step: {
			description: "Wie weit ein Schritt ihn bewegt. Null lässt ihn stufenlos drehen.",
		},
		label: {
			placeholder: "Lautstärke",
			description: "Wofür der Regler da ist.",
		},
		showValue: {
			description: "Die Zahl neben der Beschriftung zeigen.",
		},
		size: {
			description: "Größe des Reglers.",
		},
		disabled: {
			description: "Der Regler lässt sich nicht drehen und wird von der Tastatur übersprungen.",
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
		hideLabel: {
			description:
				"Die Beschriftung benennt den Drehregler für Screenreader, wird aber nicht gezeigt, wie bei der Lautstärke eines Players.",
		},
		unit: {
			description: "Hinter der Zahl geschrieben, gezeigt und vorgelesen: % lässt eine Lautstärke 80 % sagen statt 80.",
		},
	},
	presets: {
		default: "Standard",
		withValue: "Mit Wert",
		steps: "In Fünferschritten",
		small: "Klein",
		disabled: "Deaktiviert",
		invalid: "Geprüft und falsch",
	},
	events: {
		input: "Der Regler wird gedreht. Das Detail trägt Wert, Anteil und beide Enden.",
		change: "Der Regler wurde losgelassen. Das Detail ist dasselbe wie bei input.",
	},
};
