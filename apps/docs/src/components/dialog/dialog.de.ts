// <dialog> in de. Keys follow dialog.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Dialog",
	description:
		"Ein Fenster über der Seite, das auf eine Antwort wartet: eine Bestätigung, ein Formular, eine Warnung, die zuerst gelesen werden muss.",
	props: {
		open: {
			description: "Der Dialog ist zu sehen.",
		},
		size: {
			description: "Wie breit der Dialog ist, bis hin zum ganzen Fenster.",
		},
		heading: {
			description: "Die Zeile oben, die benennt, worum es geht.",
		},
		header: {
			description: "Eine zweite Zeile neben der Überschrift, für einen Schritt oder ein Datum.",
		},
		content: {
			description: "Was der Dialog sagt.",
		},
		footer: {
			description: "Die Zeile unten, neben den Schaltflächen.",
		},
		dismissable: {
			description:
				"Fügt das Schließkreuz hinzu und lässt einen Druck außerhalb des Dialogs schließen. Knöpfe im Slot „buttons“ bleiben dabei sichtbar.",
		},
		divider: {
			description: "Zeichnet die Linie unter der Überschrift.",
		},
		modal: {
			description: "Dunkelt die Seite ab und hält die Tastatur im Dialog, bis er beantwortet ist.",
		},
		dismissOnEscape: {
			description: "Escape schließt den Dialog.",
		},
		label: {
			description: "Wofür der Dialog da ist, für wen die Überschrift nicht sehen kann.",
		},
		closeLabel: {
			description: "Wie das Schließkreuz heißt.",
		},
	},
	presets: {
		default: "Standard",
		dismissable: "Mit Schließkreuz",
		small: "Klein",
		takeover: "Füllt das Fenster",
	},
	slots: {
		default: "Was der Dialog sagt.",
		hero: "Ein Bild über die ganze Breite, über der Überschrift.",
		buttons: "Die Schaltflächen unten rechts.",
	},
	events: {
		close: "Der Dialog wurde geschlossen. Das Detail sagt, wodurch.",
	},
	demo: {
		open: "Dialog zeigen",
		cancel: "Abbrechen",
		confirm: "Bestätigen",
	},
};
