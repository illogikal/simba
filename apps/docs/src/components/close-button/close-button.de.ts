// <close-button> in de. Keys follow close-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Schließen-Schaltfläche",
	description:
		"Das Kreuz, das etwas schließt: einen Dialog, eine Meldung, eine Aktionsleiste. Sie trägt keinen Text, daher wird stattdessen ihre Beschriftung vorgelesen.",
	props: {
		size: {
			description: "Größe der Schaltfläche, passend zu ihrer Umgebung.",
		},
		static: {
			description:
				"Legt die Farben für einen farbigen Hintergrund oder ein Foto fest, wo die Farben des Themes unlesbar wären.",
		},
		disabled: {
			description: "Nimmt die Schaltfläche außer Betrieb, für Maus und Tastatur.",
		},
		label: {
			description:
				"Der zugängliche Name. Die Schaltfläche zeigt keinen Text, das hier ist alles, was ein Screenreader hat.",
		},
	},
	presets: {
		default: "Standard",
		small: "Klein",
		staticWhite: "Auf dunklem Hintergrund",
		staticBlack: "Auf hellem Hintergrund",
		disabled: "Deaktiviert",
	},
	events: {
		click: "Die Schaltfläche wurde gedrückt.",
	},
};
