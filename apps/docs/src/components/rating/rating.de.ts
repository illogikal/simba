// <rating> in de. Keys follow rating.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Bewertung",
	description:
		'Eine Reihe Sterne, teils gefüllt. Es ist ein Schieberegler und kein Satz Schaltflächen: Screenreader hören "3 von 5", und die Pfeiltasten verhalten sich wie überall sonst.',
	props: {
		value: {
			description: "Wie viele Sterne gefüllt sind.",
		},
		max: {
			description: "Wie viele Sterne es gibt.",
		},
		label: {
			description: "Was bewertet wird. Ohne Beschriftung ist es eine Sternenreihe ohne Bezug.",
		},
		emphasized: {
			description: "Der betonte Stern, den Spectrum bei gewichtigen Bewertungen verwendet.",
		},
		readOnly: {
			description:
				"Sichtbar, vorgelesen und nicht änderbar. Anders als deaktiviert bleibt es in der Tabulatorreihenfolge.",
		},
		disabled: {
			description: "Kann nicht bewertet werden.",
		},
		name: {
			description: "Der Name, unter dem ein Formular den Wert sendet.",
		},
	},
	presets: {
		default: "Standard",
		emphasized: "Betont",
		readOnly: "Schreibgeschützt",
		outOfTen: "Von zehn",
		disabled: "Deaktiviert",
	},
	events: {
		change: "Die Bewertung hat sich geändert, mit dem neuen Wert.",
	},
};
