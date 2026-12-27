// <logic-button> in de. Keys follow logic-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Logik-Schaltfläche",
	description:
		"Das UND oder ODER zwischen zwei Regeln in einem Abfrage-Builder: Ein Druck sagt, ob beide zutreffen müssen oder nur eine.",
	props: {
		operator: {
			description: "Wie die Regeln ringsum verknüpft sind.",
		},
		label: {
			description: "Was darauf steht. Leer heißt: der Name des Operators in der eingestellten Sprache.",
		},
		readOnly: {
			description: "Zeigt die Verknüpfung an, ohne sie ändern zu können.",
		},
		disabled: {
			description: "Abgeschaltet: kein Zeiger, keine Tastatur, kein Druck.",
		},
	},
	presets: {
		default: "Standard",
		or: "Eine davon",
		readOnly: "Nur lesen",
		disabled: "Abgeschaltet",
	},
	events: {
		change: "Der Operator wurde umgeschaltet.",
	},
};
