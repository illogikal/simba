// <field-group> in de. Keys follow field-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Feldgruppe",
	description:
		"Die Felder, die zusammen eine Frage beantworten, mit einem Namen darüber und den Worten darunter, die sagen, was erwartet wird oder was schiefging.",
	props: {
		label: {
			description: "Wofür die ganze Gruppe da ist.",
		},
		size: {
			description: "Größe der Beschriftung und der Worte darunter.",
		},
		horizontal: {
			description: "Die Felder nebeneinander statt untereinander.",
		},
		sideLabel: {
			description: "Der Name neben den Feldern statt darüber.",
		},
		helpText: {
			description: "Die Worte unter der Gruppe, die sagen, was von ihr erwartet wird.",
		},
		errorText: {
			description: "Die Worte unter der Gruppe, solange sie falsch ist, anstelle der Hilfe.",
		},
		validation: {
			description: "Ob geprüft wurde, was die Gruppe enthält, und wie es ausging.",
		},
		required: {
			description: "Kennzeichnet die Gruppe als eine, die beantwortet werden muss.",
		},
		disabled: {
			description: "Die ganze Gruppe ist außer Betrieb.",
		},
	},
	presets: {
		default: "Standard",
		horizontal: "Nebeneinander",
		sideLabel: "Name neben den Feldern",
		invalid: "Geprüft und falsch",
		required: "Pflicht",
	},
	slots: {
		default: "Die Felder der Gruppe.",
	},
	demo: {
		email: "Per E-Mail",
		text: "Per SMS",
	},
};
