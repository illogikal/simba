// <body> in de. Keys follow body.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Fließtext",
	description: "Fließtext in Spectrums Schriftskala: ein Absatz, eine Beschreibung, eine Nachricht.",
	props: {
		color: {
			description: "Eine eigene Textfarbe in einer beliebigen CSS-Farbe, über Spectrums Hook --mod-body-font-color.",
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
			description: "Größe auf Spectrums Fließtextskala, XS bis XXXL.",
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
	},
	presets: {
		default: "Standard",
		large: "Groß",
		serif: "Serifen",
		strong: "Kräftig",
		emphasized: "Betont",
	},
	slots: {
		default: "Die Worte des Absatzes.",
	},
};
