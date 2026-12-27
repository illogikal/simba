// <tooltip> in de. Keys follow tooltip.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Tooltip",
	description:
		"Eine kurze Beschriftung, die neben einem Bedienelement erscheint, solange der Zeiger darauf ruht oder es den Tastaturfokus hat. Sie benennt oder erklärt das Element: Längeres zum Lesen oder etwas zum Drücken gehört in ein Popover.",
	props: {
		color: {
			description:
				"Ein eigener Hintergrund in einer beliebigen CSS-Farbe statt dem der Variante (ihr Zeichen bleibt). Der Text wird schwarz oder weiß, je nachdem, was darauf lesbar ist.",
		},
		label: {
			description: "Der angezeigte Text. Kurz halten: ein Name oder eine Zeile.",
		},
		variant: {
			description:
				"Alle Farben, die ein Badge hat: Neutral und Akzent; Info, Positiv, Hinweis und Negativ mit einem Zeichen vor dem Text; die vierzehn benannten Farben von Grau bis Magenta; oder transparent, nur der Text auf dem, was dahinter liegt.",
		},
		placement: {
			description: "Auf welcher Seite des Elements er erscheint. Anfang und Ende folgen der Leserichtung.",
		},
		alignment: {
			description: "Wo er entlang dieser Seite ausgerichtet ist.",
		},
		tip: {
			description: "Das kleine Dreieck, das auf das Element zeigt.",
		},
		delay: {
			description: "Wie lange der Zeiger ruht, bevor er erscheint, in Millisekunden. Tastaturfokus öffnet ihn sofort.",
		},
		disabled: {
			description: "Erscheint nie.",
		},
		open: {
			description:
				"Ob er angezeigt wird. Setzen, um einen Tooltip für eine Tour oder einen Screenshot offen zu halten.",
		},
		shortcut: {
			description:
				"Die Tasten, die den Auslöser drücken, hinter der Beschriftung gezeigt. Eine Werkzeugleiste mit Tastenkürzeln trägt sie für die Elemente ein, die sie bindet.",
		},
	},
	presets: {
		notice: "Hinweis",
		purple: "Lila",
		yellow: "Gelb",
		accent: "Akzent",
		clear: "Transparent",
		custom: "Eigene Farbe",
		default: "Standard",
		open: "Offen",
		below: "Darunter",
		beside: "Daneben",
		info: "Info",
		positive: "Positiv",
		negative: "Negativ",
		shortcut: "Mit Tastenkürzel",
	},
	slots: {
		default: "Das Element, zu dem er gehört: sein erstes Kind, das er mit aria-describedby beschreibt.",
	},
	demo: {
		button: "Link kopieren",
	},
};
