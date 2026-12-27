// <scroll-menu> in de. Keys follow scroll-menu.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Scroll-Menü",
	description: "Eine lange Seite neben einem Menü ihrer Abschnitte, mit dem gerade gelesenen markiert.",
	props: {
		sections: {
			description: "Die Abschnitte: ein Schlüssel, der die id des gemeinten Seitenteils ist, und wie er im Menü heißt.",
		},
		current: {
			description: "Welcher Abschnitt markiert ist, über den Schlüssel. Leer markiert den ersten.",
		},
		side: {
			description: "Auf welcher Seite des Inhalts das Menü steht. Ein schmales Fenster stellt es ohnehin darüber.",
		},
		menuWidth: {
			description: "Wie breit die Menüspalte ist.",
		},
		label: {
			description: "Wofür das Menü da ist, für wen ihm allein begegnet.",
		},
		offset: {
			description:
				"Wie weit unter dem oberen Rand des Inhalts ein Abschnitt als der gelesene gilt. Eine Seite mit eigener Kopfzeile will etwa deren Höhe.",
		},
	},
	presets: {
		default: "Standard",
		end: "Menü auf der anderen Seite",
		wide: "Breiteres Menü",
	},
	slots: {
		default: "Der Inhalt, in Abschnitten mit ids, die zu den Schlüsseln passen.",
	},
	events: {
		change: "Der gelesene Abschnitt hat gewechselt. Das Detail trägt seinen Schlüssel.",
		select: "Ein Abschnitt wurde im Menü gewählt.",
	},
	demo: {
		section1: "Einführung",
		section2: "Was Sie zusagen",
		section3: "Was wir mit Ihren Daten tun",
		section4: "Kontakt",
	},
};
