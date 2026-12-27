// <popover> in de. Keys follow popover.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Popover",
	description:
		"Eine Karte, die an etwas hängt und über allem anderen auf der Seite liegt. Die Menüs, Listen und Kalender der Bibliothek sind alle dies mit anderem Inhalt.",
	props: {
		open: {
			description: "Ob das Popover zu sehen ist.",
		},
		placement: {
			description: "An welcher Seite des Ankers es hängt. Ist dort kein Platz, klappt es auf die andere Seite.",
		},
		alignment: {
			description: "An welcher Kante des Ankers es auf der anderen Achse ausgerichtet wird.",
		},
		tip: {
			description: "Spectrums kleines Dreieck zeichnen, das zurück auf den Anker zeigt.",
		},
		card: {
			description:
				"Eine Karte um den Inhalt zeichnen. Aus für Inhalt, der seine eigene zeichnet — dann ist das Popover nur Position.",
		},
		gap: {
			description: "Abstand zwischen Anker und Popover, in Pixeln.",
		},
		matchWidth: {
			description: "Genau die Breite des Ankers annehmen, wie eine Liste unter ihrem Feld.",
		},
		minWidth: {
			description: "Nie schmaler als der Anker sein, wie ein Menü unter seiner Schaltfläche.",
		},
		dismissable: {
			description: "Escape und ein Klick außerhalb schließen es. Aus für ein Popover, das die Seite selbst schließt.",
		},
		label: {
			description:
				"Wie das Popover heißt, für Screenreader, wenn es für sich steht und nicht die Liste eines Feldes ist.",
		},
	},
	presets: {
		default: "Standard",
		withTip: "Mit Spitze",
		beside: "Neben dem Anker",
		above: "Über dem Anker",
	},
	slots: {
		default: "Was immer im Popover steht.",
	},
	events: {
		open: "Das Popover ging auf oder zu, auf welchem Weg auch immer.",
		dismiss: "Der Nutzer hat es geschlossen: Escape, Klick außerhalb oder Tab.",
	},
	demo: {
		open: "Popover zeigen",
		text: "Ein Popover fasst alles, was eine Seite neben etwas stellen möchte: ein paar Worte, ein Formular, eine Liste.",
	},
};
