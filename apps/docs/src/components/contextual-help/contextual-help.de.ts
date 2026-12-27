// <contextual-help> in de. Keys follow contextual-help.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Kontexthilfe",
	description:
		"Eine kleine, dezente Schaltfläche neben einem Feld oder einer Überschrift, die ein paar Worte dazu öffnet und vielleicht einen Link zum Rest. Für ein, zwei Sätze: Ein Formular oder etwas zum Ausfüllen braucht ein eigenes Popover.",
	props: {
		icon: {
			description: "Info für Wissenswertes zum Element daneben, oder Hilfe für seine Bedienung.",
		},
		heading: {
			description: "Der Titel oben auf der Karte, der sie auch für Screenreader benennt.",
		},
		body: {
			description: "Der Text unter der Überschrift. Kinder ersetzen ihn, für mehr als ein, zwei Sätze.",
		},
		linkLabel: {
			description: "Der Text eines Links am Ende, dorthin, wo alles steht.",
		},
		linkHref: {
			description: "Wohin dieser Link führt. Der Link erscheint nur mit beidem.",
		},
		placement: {
			description: "Auf welcher Seite der Schaltfläche die Karte aufgeht.",
		},
		alignment: {
			description: "Wo die Karte entlang dieser Seite ausgerichtet ist.",
		},
		label: {
			description: "Wie die Schaltfläche für Screenreader heißt. Leer ist „Information“ oder „Hilfe“, je nach Symbol.",
		},
		open: {
			description: "Ob die Karte angezeigt wird. Escape oder ein Klick außerhalb schließt sie.",
		},
	},
	presets: {
		default: "Standard",
		open: "Offen",
		withLink: "Mit Link",
		above: "Darüber",
	},
	events: {
		open: "Die Karte ging auf oder zu; detail ist true, wenn sie aufging.",
	},
	slots: {
		default: "Der Text unter der Überschrift, anstelle von body.",
	},
	demo: {
		label: "Berechtigungen",
	},
};
