// <gallery-card> in de. Keys follow gallery-card.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Galeriekarte",
	description: "Eine Karte, die vor allem aus ihrem Bild besteht, für eine Wand davon: Fotos, Vorlagen, Cover.",
	props: {
		title: {
			description: "Der Name der Karte, unter dem Bild.",
		},
		subtitle: {
			description: "Eine zweite Zeile unter dem Namen.",
		},
		description: {
			description: "Ein, zwei Zeilen darüber, was das Bild zeigt.",
		},
		coverPhoto: {
			description: "Das Bild, aus dem die Karte vor allem besteht.",
		},
		ratio: {
			description: "Wie hoch das Bild gegenüber seiner Breite steht, als CSS-Verhältnis.",
		},
		selection: {
			description: "Wie die Auswahl gezeigt wird: Haken in der Ecke, Nummer für die Reihenfolge, Tönung oder nichts.",
		},
		selected: {
			description: "Die Karte ist ausgewählt.",
		},
		order: {
			description:
				"Welche Position die Karte in der Auswahlreihenfolge hat, bei nummerierter Auswahl. 0 lässt den Ring leer.",
		},
	},
	presets: {
		default: "Standard",
		wide: "Breit",
		ordered: "Nummeriert",
		checkbox: "Ausgewählt, mit Haken",
	},
	slots: {
		preview: "Das Bild, anstelle eines Titelbilds.",
		actions: "Schaltflächen neben dem Titel.",
		default: "Alles Weitere, unter dem Inhalt.",
	},
};
