// <typography> in de. Keys follow typography.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Typografie",
	description:
		"Ein Block aus Überschriften, Absätzen, Details und Code mit Spectrums Abständen dazwischen. Die Einstellungen hier gelten für alle vier Tags zugleich; jedes übernimmt, was es kennt, und der Code zeigt jedes einzeln.",
	props: {
		lang: {
			description:
				"Die Sprache des Textes darin. Spectrum setzt Chinesisch, Japanisch und Koreanisch in seinen CJK-Schriften und -Größen, Arabisch und Hebräisch in deren. Leer überlässt es der Seite. Das Feld schlägt die Sprachen dieser Dokumentation vor; jeder Sprachcode lässt sich eintippen.",
		},
		parts: {
			description:
				"Welche der vier gezeigt werden: Detail, Überschrift, Fließtext und Code lassen sich einzeln ein- und ausschalten, zu Beginn alle vier.",
		},
		text: {
			description: "Der Text, den jedes Tag zeigt. Leer zeigt jedes seinen eigenen.",
		},
		size: {
			description: "Die Größe für alle vier. Ein Tag ohne diese Größe nimmt die nächstliegende.",
		},
		color: {
			description: "Eine Textfarbe für alle vier, über den font-color-Hook jedes Tags.",
		},
		serif: {
			description: "Spectrums Serifenschrift, für alle außer Code.",
		},
		emphasized: {
			description: "Betont: kursiv in lateinischen Schriften.",
		},
		strong: {
			description: "Kräftig: ein schwererer Schnitt.",
		},
		light: {
			description: "Der leichte Schnitt einer Überschrift und eines Details. Fließtext und Code haben keinen.",
		},
		inline: {
			description: "Jedes in der Zeile des umgebenden Texts.",
		},
		pre: {
			description: "Code als Block, der seine Zeilenumbrüche behält.",
		},
		noMargin: {
			description: "Ohne die Abstände des Blocks zwischen ihnen.",
		},
	},
	presets: {
		default: "Standard",
		large: "Sehr groß",
		serif: "Serifen",
		colored: "Akzentfarbe, kräftig",
		inline: "Inline, ohne Abstände",
		japanese: "Japanisch",
	},
	slots: {
		default: "Überschriften, Fließtexte, Details und Code.",
	},
	demo: {
		detail: "Konto",
		heading: "Abrechnung und Rechnungen",
		body: "Ihr Tarif verlängert sich am Ersten jedes Monats. Sie können ihn jederzeit ändern oder beenden.",
		code: "plan.renew()  # am Ersten jedes Monats",
	},
};
