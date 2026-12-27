// <code> in de. Keys follow code.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Code",
	description: "Ein Name, ein Wert oder eine Codezeile, in Spectrums Codeschrift.",
	props: {
		color: {
			description: "Eine eigene Textfarbe in einer beliebigen CSS-Farbe, über Spectrums Hook --mod-code-font-color.",
		},
		inline: {
			description: "In der Zeile des umgebenden Texts statt als eigener Block.",
		},
		noMargin: {
			description: "Ohne den Abstand, den Spectrum in einem Typography-Block darüber und darunter setzt.",
		},
		pre: {
			description: "Ein Codeblock, der Zeilenumbrüche und Leerzeichen behält, in einem <pre>.",
		},
		text: {
			description: "Die Worte, wenn das Tag keine eigenen Kinder hat.",
		},
		size: {
			description: "Größe auf Spectrums Codeskala, XS bis XL.",
		},
		strong: {
			description: "Kräftiger, wie Spectrums Variante „strong“.",
		},
		emphasized: {
			description: "Betont: kursiv in lateinischen Schriften, kräftiger in Chinesisch, Japanisch und Koreanisch.",
		},
	},
	presets: {
		block: "Codeblock",
		default: "Standard",
		large: "Groß",
		strong: "Kräftig",
	},
	slots: {
		default: "Der Code.",
	},
};
