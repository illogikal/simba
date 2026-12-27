// <counter> in de. Keys follow counter.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Zähler",
	description:
		"Eine Zahl, die zu ihrem Wert hochzählt, statt einfach dazustehen – für die Kennzahlen eines Dashboards oder die eine Zahl, um die eine Seite gebaut ist.",
	props: {
		value: {
			description:
				"Die Zahl, zu der gezählt wird. Wird sie erneut gesetzt, zählt es von dort weiter, wo es gerade steht.",
		},
		from: {
			description: "Die Zahl, bei der es beginnt und zu der es beim Neustart zurückkehrt.",
		},
		shown: {
			description: "Wo das Zählen gerade steht. Das Tag schreibt es in jedem Frame.",
		},
		duration: {
			description: "Wie lange das Zählen dauert, in Millisekunden. Null setzt die Zahl sofort.",
		},
		decimals: {
			description: "Wie viele Nachkommastellen gezählt und gezeigt werden.",
		},
		format: {
			description: "Wie die Zahl geschrieben wird: schlicht, als Geld, als Prozent oder gekürzt.",
		},
		currency: {
			description: "Welche Währung, als dreistelliger Code, wenn die Zahl Geld ist.",
		},
		locale: {
			placeholder: "de-AT",
			description: "Die Sprache, in der die Zahl geschrieben wird. Leer ist die des Lesers.",
		},
		prefix: {
			description: "Steht vor der Zahl.",
		},
		suffix: {
			description: "Steht nach der Zahl.",
		},
		counting: {
			description: "Wird vom Zähler gesetzt, solange er zählt.",
		},
	},
	presets: {
		default: "Standard",
		money: "Geld",
		compact: "Gekürzt",
		slow: "Langsam, mit Wort",
	},
	events: {
		complete: "Das Zählen hat seinen Wert erreicht. Das Detail trägt den Wert.",
	},
};
