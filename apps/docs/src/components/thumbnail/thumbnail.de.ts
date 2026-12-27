// <thumbnail> in de. Keys follow thumbnail.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Miniatur",
	description:
		"Eine kleine quadratische Vorschau eines Bildes, einer Ebene oder einer Farbe. Durch ein Bild mit Transparenz scheint ein Schachbrett, damit sich transparent von Weiß unterscheiden lässt.",
	props: {
		src: {
			description: "Adresse des Bildes.",
		},
		alt: {
			description:
				"Was das Bild zeigt, für Lesende, die es nicht sehen. Leer kennzeichnet es als Dekoration – richtig, wenn eine Beschriftung daneben dasselbe sagt.",
		},
		size: {
			description: "Spectrums Miniaturgröße, 50 bis 1000. Jede Zahl wird in der nächstliegenden gezeichnet.",
		},
		cover: {
			description: "Das Bild füllt das Quadrat und wird beschnitten, statt hineinzupassen.",
		},
		layer: {
			description: "Als Ebene in einem Ebenenbedienfeld gezeichnet, mit Rahmen und Auswahlzustand.",
		},
		background: {
			description: "Eine Farbe hinter dem Bild anstelle des Schachbretts.",
		},
		selected: {
			description: "Als die gewählte markiert, für eine Ebene.",
		},
		disabled: {
			description: "Abgeblendet: sichtbar, aber nicht verfügbar.",
		},
	},
	presets: {
		selected: "Ausgewählt",
		default: "Standard",
		transparent: "Mit Transparenz",
		cover: "Zum Füllen beschnitten",
		background: "Auf einer Farbe",
		layer: "Eine gewählte Ebene",
		large: "Groß",
		disabled: "Deaktiviert",
	},
};
