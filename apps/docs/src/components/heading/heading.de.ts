// <heading> in de. Keys follow heading.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Überschrift",
	description:
		"Der Titel einer Seite oder eines Abschnitts, in Spectrums Schriftskala. Die Gliederungsebene folgt der Größe, wenn sie nicht angegeben ist.",
	props: {
		color: {
			description: "Eine eigene Textfarbe in einer beliebigen CSS-Farbe, über Spectrums Hook --mod-heading-font-color.",
		},
		inline: {
			description: "In der Zeile des umgebenden Texts statt als eigener Block.",
		},
		noMargin: {
			description: "Ohne den Abstand, den Spectrum in einem Typography-Block darüber und darunter setzt.",
		},
		text: {
			description: "Die Worte, wenn das Tag keine eigenen Kinder hat.",
		},
		size: {
			description: "Größe auf Spectrums Überschriftenskala, XXS bis XXXL.",
		},
		weight: {
			description: "Spectrums kräftiges oder leichtes Gewicht; Standard ist sein eigenes.",
		},
		serif: {
			description: "In Spectrums Serifenschrift statt der serifenlosen gesetzt.",
		},
		strong: {
			description: "Kräftiger, wie Spectrums Variante „strong“.",
		},
		emphasized: {
			description: "Betont: kursiv in lateinischen Schriften, kräftiger in Chinesisch, Japanisch und Koreanisch.",
		},
		level: {
			description:
				"Welche Überschrift es in der Gliederung der Seite ist, 1 bis 6. 0 leitet sie aus der Größe ab: ab XL ist es 1, L ist 2, M ist 3 und so weiter.",
		},
	},
	presets: {
		default: "Standard",
		large: "Groß",
		heavy: "Kräftig",
		light: "Leicht",
		serif: "Serifen",
		emphasized: "Betont",
	},
	slots: {
		default: "Die Worte der Überschrift.",
	},
};
