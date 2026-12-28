// <field-label> in de. Keys follow field-label.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Feldbeschriftung",
	description:
		"Der kleine Text, der ein Feld benennt, mit dem Sternchen für Pflichtfelder. Mit einem Feld zum Beschriften wird ein <label> gerendert, ohne eines ein <span> — etwa für die Anzahl in einer Aktionsleiste.",
	props: {
		label: {
			description: "Der Text. Kinder ersetzen ihn, wenn die Beschriftung mehr als eine Zeichenkette braucht.",
		},
		forId: {
			description:
				"Die id des Formularelements, das hier beschriftet wird. Mit ihr ein `<label for>`, ohne sie ein `<span>`.",
		},
		size: {
			description: "Größe des Textes, passend zum benannten Feld.",
		},
		side: {
			description: "Setzt die Beschriftung neben das Feld statt darüber, links oder rechts ausgerichtet.",
		},
		required: {
			description:
				"Zeigt das Sternchen. Markieren Sie auch das Feld selbst als Pflichtfeld — dies ist nur das Zeichen dafür.",
		},
		disabled: {
			description: "Dimmt die Beschriftung, für ein Feld außer Betrieb.",
		},
	},
	presets: {
		default: "Standard",
		required: "Pflichtfeld",
		beside: "Neben dem Feld",
		standing: "Reiner Text",
		disabled: "Deaktiviert",
	},
	slots: {
		default: "Der Inhalt der Beschriftung anstelle des Textes.",
		contextualHelp:
			"Eine ContextualHelp (das ⓘ) hinter der Beschriftung, außerhalb von ihr, damit ihre Schaltfläche nicht als Teil des Feldnamens vorgelesen wird.",
	},
};
