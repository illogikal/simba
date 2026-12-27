// <detail> in de. Keys follow detail.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Detail",
	description: "Spectrums kleine Großbuchstaben: die Beschriftung über einer Gruppe, oder wann etwas geschah.",
	props: {
		color: {
			description: "Eine eigene Textfarbe in einer beliebigen CSS-Farbe, über Spectrums Hook --mod-detail-font-color.",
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
			description: "Größe auf Spectrums Detailskala, S bis XL.",
		},
		light: {
			description: "Spectrums leichteres Gewicht für ein Detail.",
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
		light: "Leicht",
		serif: "Serifen",
	},
	slots: {
		default: "Die Worte des Details.",
	},
};
