// <badge> in de. Keys follow badge.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Badge",
	description:
		"Badges kennzeichnen kompakt einen Status oder eine Kategorie – ein Status neben einem Titel, eine Zahl auf einer Karte. Die sechs semantischen Varianten tragen Bedeutung, die Farben nicht: Farbe allein darf nie die Aussage sein.",
	props: {
		ownColor: {
			description:
				"Eine eigene Farbe der Seite statt der der Variante. Die Beschriftung bleibt, wie sie ist — wähle also etwas, auf dem eine weiße Beschriftung lesbar ist.",
		},
		label: {
			description:
				'Text des Badges. Als Inhalt des Tags (`<Badge> "Entwurf"`) oder als `label=`. Mit Icon und ohne Text wird er zum zugänglichen Namen.',
		},
		variant: {
			description:
				"Bedeutung oder Farbe. `accent`, `informative`, `neutral`, `positive`, `notice` und `negative` werden als Bedeutung gelesen, der Rest sind Farben zum Unterscheiden von Kategorien.",
		},
		size: {
			description: "Größe des Badges.",
		},
		icon: {
			description: "Name eines Spectrum-Workflow-Icons vor dem Text. Ohne Text zeigt das Badge nur das Icon.",
			placeholder: "z. B. Checkmark",
		},
		hideLabel: {
			description: "Badge nur mit Icon. Ein `label` behalten, damit Screenreader es benennen können.",
		},
		fixed: {
			description:
				"Heftet das Badge an eine Kante des umgebenden Elements – für ein Badge über einer Karte oder einem Bild.",
		},
	},
	presets: {
		ownColor: "Eine eigene Farbe",
		default: "Standard",
		shipped: "Versendet",
		failed: "Fehlgeschlagen",
		notice: "Prüfung nötig",
		category: "Kategorie",
		large: "Groß, Akzent",
		iconOnly: "Nur Icon",
	},
};
