// <asset-list> in de. Keys follow asset-list.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Medienliste",
	description:
		"Eine Liste von Objekten — Dateien, Ordner, Töne, Bilder — jeweils mit Namen und Art. Sie ist ein Baum: eine Ordnerzeile enthält die Zeilen darunter. Die Zeilen sind ihre Kinder.",
	props: {
		label: {
			description: "Wovon dies eine Liste ist. Ein Baum ohne Namen gibt dem Screenreader nichts anzusagen.",
		},
		selectable: {
			description: "Setzt ein Häkchen in jede Zeile, für eine Liste zum Auswählen.",
		},
	},
	presets: {
		default: "Standard",
		selectable: "Auswählbar",
	},
	demo: {
		report: "Bericht.pdf",
		photos: "Fotos",
		picture: "boot.jpg",
		track: "Thema.wav",
	},
	slots: {
		default: "Die Zeilen als `<AssetListItem>`-Kinder. Die Zeilen eines Ordners sind wiederum dessen Kinder.",
	},
};
