// <alert-banner> in de. Keys follow alert-banner.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Warnbanner",
	description:
		"Eine Leiste oben über einer Seite oder einem Bereich mit etwas, das die ganze App betrifft, etwa eine verlorene Verbindung oder eine ablaufende Sitzung, und vielleicht eine Sache, die man dagegen tun kann. Eine Meldung zu einem Teil der Seite ist ein Inline-Hinweis, eine, die kommt und geht, ein Toast.",
	props: {
		variant: {
			description:
				"Neutral, Info, Positiv, Warnung oder Negativ. Positiv und Warnung kommen von simba, auf Spectrums eigenen Positiv- und Hinweisfarben; Warnung ist dunkler Text auf Orange.",
		},
		text: {
			description: "Die Meldung. Kinder ersetzen sie.",
		},
		actionLabel: {
			description: "Die eine Sache, die man tun kann, als Kontur-Schaltfläche am Ende. Leer heißt keine.",
		},
		dismissable: {
			description:
				"Eine Schließen-Schaltfläche hinter einem Trenner. Aus für ein Banner, das bleiben muss, bis seine Ursache behoben ist.",
		},
		closeLabel: {
			description: "Wie die Schließen-Schaltfläche für Screenreader heißt.",
		},
		open: {
			description: "Ob es angezeigt wird. Die Schließen-Schaltfläche schließt es.",
		},
	},
	presets: {
		default: "Standard",
		info: "Info",
		positive: "Positiv",
		warning: "Warnung",
		negative: "Negativ",
		fixed: "Nicht schließbar",
	},
	events: {
		action: "Seine Schaltfläche wurde gedrückt.",
		close: "Seine Schließen-Schaltfläche wurde gedrückt, und es ging zu.",
	},
	slots: {
		default: "Die Meldung, anstelle von text.",
	},
};
