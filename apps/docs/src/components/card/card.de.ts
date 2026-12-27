// <card> in de. Keys follow card.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Karte",
	description:
		"Eine Sache auf einer Seite — eine Datei, ein Projekt, eine Person — mit Bild, Namen und ein, zwei Zeilen dazu.",
	props: {
		title: {
			description: "Der Name der Karte, die erste Zeile.",
		},
		subtitle: {
			description: "Eine zweite Zeile darunter: eine Art, eine Größe, ein Datum.",
		},
		description: {
			description: "Ein, zwei Zeilen über die Sache, für die die Karte steht.",
		},
		coverPhoto: {
			description: "Das Bild oben quer, oder seitlich, wenn die Karte liegt.",
		},
		footer: {
			description: "Das Kleingedruckte unter dem Inhalt. Bei liegender Karte lässt Spectrum es weg.",
		},
		quiet: {
			description: "Ohne Rahmen, für ein Raster von Karten auf einer Seite, die schon eine Fläche ist.",
		},
		orientation: {
			description: "Stehend mit dem Bild über den Worten, oder liegend mit dem Bild daneben.",
		},
		selectable: {
			description: "Die Karte lässt sich auswählen: sie reagiert auf Klick und Eingabetaste und sagt, was sie ist.",
		},
		selected: {
			description: "Die Karte ist ausgewählt.",
		},
		dropTarget: {
			description: "Etwas wird über die Karte gezogen.",
		},
	},
	presets: {
		default: "Standard",
		quiet: "Leise",
		horizontal: "Liegend",
		selectable: "Ausgewählt",
	},
	slots: {
		preview: "Das Bild, anstelle eines Titelbilds.",
		actions: "Schaltflächen neben dem Titel.",
		default: "Alles Weitere, unter dem Inhalt.",
	},
};
