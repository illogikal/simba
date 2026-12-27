// <asset> in de. Keys follow asset.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Medienobjekt",
	description:
		"Wie etwas aussieht, bevor man es öffnet: ein Bild davon oder die Zeichnung einer Datei oder eines Ordners, wenn es kein Bild gibt. Es füllt den Kasten, den es bekommt — der Kasten bestimmt die Größe.",
	props: {
		kind: {
			description: "Wofür das Objekt steht. Ein Bild zeigt sich selbst; Datei und Ordner werden gezeichnet.",
		},
		src: {
			description: "Das Bild, für ein Bildobjekt. Ohne etwas zu zeigen wird die Dateizeichnung verwendet.",
		},
		label: {
			description:
				"Was das Bild zeigt. Datei oder Ordner neben dem eigenen Namen sind Dekoration und bleiben beim Vorlesen außen vor, sofern hier nichts steht.",
		},
	},
	presets: {
		image: "Bild",
		file: "Datei",
		folder: "Ordner",
		empty: "Bild ohne Inhalt",
	},
};
