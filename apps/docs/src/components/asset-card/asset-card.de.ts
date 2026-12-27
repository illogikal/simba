// <asset-card> in de. Keys follow asset-card.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Medienkarte",
	description:
		"Ein Objekt in einer Galerie: sein Bild, sein Name und was sonst dazu zu sagen ist. Eine Karte, die ausgewählt werden kann, ist ein Bedienelement — sie meldet die Auswahl und überlässt die Bedeutung der App.",
	props: {
		title: {
			description: "Der Name des Objekts.",
		},
		detail: {
			description: "Der kleine Text neben dem Namen: Dateityp, Größe, Datum.",
		},
		content: {
			description: "Ein bis zwei Zeilen unter der Kopfzeile. Kinder ersetzen sie.",
		},
		kind: {
			description: "Wofür das Objekt steht, wenn es kein Bild gibt: Datei oder Ordner.",
		},
		src: {
			description: "Das Bild.",
		},
		selection: {
			description:
				"Wie die Auswahl gezeigt wird: eine Marke in der Ecke, eine Nummer in der Reihenfolge der Auswahl, oder nur eine Tönung mit etwas kleiner gezeichnetem Bild.",
		},
		selected: {
			description: "Ob diese Karte ausgewählt ist.",
		},
		order: {
			description: "Die Position in der Auswahlreihenfolge, für die nummerierte Art. 0 heißt ohne Nummer.",
		},
		dropTarget: {
			description: "Etwas wird auf die Karte gezogen.",
		},
	},
	presets: {
		default: "Standard",
		checkbox: "Ausgewählt, mit Marke",
		ordered: "Ausgewählt, nummeriert",
		highlight: "Ausgewählt, hervorgehoben",
		folder: "Ordner",
	},
	slots: {
		default: "Was über das Objekt gesagt wird, anstelle des Textes.",
	},
	events: {
		select: "Die Karte wurde aus- oder abgewählt. Das Detail ist der neue Zustand.",
	},
};
