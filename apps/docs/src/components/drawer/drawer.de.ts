// <drawer> in de. Keys follow drawer.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Schublade",
	description:
		"Ein Feld, das von einem Fensterrand hereinfährt, für die Einstellungen oder Einzelheiten, die neben die Seite gehören statt darüber.",
	props: {
		open: {
			description: "Die Schublade ist zu sehen.",
		},
		side: {
			description: "Von welchem Rand sie hereinfährt. Anfang und Ende folgen der Leserichtung.",
		},
		size: {
			description: "Wie weit sie von ihrem Rand hereinreicht.",
		},
		heading: {
			description: "Die Zeile oben, die benennt, was darin steht.",
		},
		content: {
			description: "Was die Schublade sagt.",
		},
		dismissable: {
			description: "Fügt das Schließkreuz hinzu und lässt einen Druck außerhalb schließen.",
		},
		modal: {
			description: "Dunkelt die Seite ab und hält die Tastatur in der Schublade, bis sie geschlossen ist.",
		},
		dismissOnEscape: {
			description: "Escape schließt die Schublade.",
		},
		label: {
			description: "Wofür die Schublade da ist, für wen die Überschrift nicht sehen kann.",
		},
		closeLabel: {
			description: "Wie das Schließkreuz heißt.",
		},
	},
	presets: {
		default: "Standard",
		start: "Vom Anfangsrand",
		bottom: "Von unten",
		large: "Groß",
	},
	slots: {
		default: "Was die Schublade enthält.",
		footer: "Die Zeile unten, für die Schaltflächen.",
	},
	events: {
		close: "Die Schublade wurde geschlossen. Das Detail sagt, wodurch.",
	},
	demo: {
		open: "Schublade zeigen",
		done: "Fertig",
	},
};
