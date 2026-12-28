// <slider> in de. Keys follow slider.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Schieberegler",
	description:
		"Eine Zahl, die durch Schieben eines Griffs auf einer Schiene gewählt wird. Für Werte, bei denen das Gefühl mehr zählt als die Ziffern — Lautstärke, Preisgrenze, Weichheit eines Pinsels.",
	props: {
		fillColor: {
			description:
				"Die Farbe des gefüllten Teils der Spur oder des Bereichs zwischen den Griffen eines Intervalls, als beliebige CSS-Farbe. Leer ist die von Spectrum.",
		},
		value: {
			description: "Die Zahl des Griffs. Bei einem Bereich die des ersten Griffs.",
		},
		secondValue: {
			description:
				"Die Zahl des zweiten Griffs bei einem Bereich. Die Reihenfolge ist frei: Jeder Griff darf am anderen vorbei.",
		},
		min: {
			description: "Der niedrigste Wert.",
		},
		max: {
			description: "Der höchste Wert.",
		},
		step: {
			description: "Wie weit eine Pfeiltaste oder eine Raste beim Ziehen den Griff bewegt.",
		},
		range: {
			description: "Zwei Griffe mit gefülltem Bereich dazwischen: von und bis.",
		},
		ramp: {
			description:
				"Die Schiene wird als Keil gezeichnet, von nichts bis zur vollen Stärke — für Werte ohne natürliche Einheit.",
		},
		filled: {
			description: "Die Schiene ist von einem Ende bis zum Griff eingefärbt.",
		},
		fillFrom: {
			description: "Wo die Füllung beginnt — für einen Regler beiderseits einer Mitte, etwa eine Balance.",
		},
		label: {
			description: "Wofür die Zahl steht, über der Schiene.",
		},
		showValue: {
			description: "Die Zahl selbst, am Ende der Beschriftungszeile.",
		},
		sideLabel: {
			description: "Die Beschriftung neben der Schiene statt darüber.",
		},
		ticks: {
			description: "Wie viele Markierungen gleichmäßig auf der Schiene liegen.",
		},
		tickLabels: {
			description:
				"Worte unter den Markierungen: eines pro Zeile oder durch Kommas getrennt. Leere Einträge bleiben unbeschriftet.",
		},
		size: {
			description: "Größe von Griff und Schiene.",
		},
		disabled: {
			description: "Die Griffe lassen sich nicht bewegen.",
		},
		name: {
			description: "Unter welchem Namen ein Formular die Zahl bzw. die beiden Zahlen sendet.",
		},
		hideLabel: {
			description:
				"Die Beschriftung benennt den Griff für Screenreader, wird aber nicht gezeigt, wie beim Suchregler eines Players.",
		},
		valueText: {
			description:
				"Was der Wert in Worten sagt, gezeigt und vorgelesen statt der Zahl: 1:12 von 3:40 statt 33. Nicht für einen Bereich.",
		},
	},
	presets: {
		fillColor: "Eigene Füllfarbe",
		default: "Standard",
		filled: "Gefüllte Schiene",
		fromMiddle: "Aus der Mitte gefüllt",
		range: "Bereich",
		ramp: "Keil",
		ticks: "Markierungen und Worte",
		sideLabel: "Beschriftung daneben",
		disabled: "Deaktiviert",
	},
	events: {
		input: "Ein Griff bewegt sich, mit der Zahl, die er gerade durchläuft.",
		change: "Ein Griff wurde losgelassen, mit der Zahl, auf der er liegt.",
	},
};
