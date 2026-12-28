// <icon> in de. Keys follow icon.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Symbol",
	description:
		"Ein Spectrum-Workflow-Symbol nach Namen, gezeichnet in der aktuellen Textfarbe. Geben Sie ein Label an, wenn es allein eine Bedeutung trägt; lassen Sie das Label leer, wenn der danebenstehende Text bereits dasselbe sagt.",
	props: {
		iconSet: {
			description:
				"Welche Art Symbol der Name meint: ein Workflow-Symbol aus einem Symbolpaket oder eines der UI-Symbole von Spectrum (etwa Chevron100), deren Größe im Namen steckt.",
		},
		fill: {
			description:
				"Die Farbe, in der das Symbol gezeichnet wird, als beliebige CSS-Farbe. Leer übernimmt die Farbe des umgebenden Texts.",
		},
		name: {
			description:
				"Der Name des Icons. Ein Workflow-Icon allein (`Edit`, `Star`); eines aus einem anderen Set mit dem Paket davor: `ui:ChevronDown100` für die UI-Icons von Spectrum, `lucide:rocket`, `flags:jp`. Das Bibliotheksmenü des Felds wählt das Set, und seine Liste zeigt jedes Icon.",
		},
		size: {
			description: "Spectrum-Symbolgröße.",
		},
		label: {
			description: "Zugänglicher Name. Leer: Das Symbol ist dekorativ und für Screenreader verborgen.",
			placeholder: "z. B. Favorite",
		},
		flipRtl: {
			description:
				"Symbol auf Seiten von rechts nach links spiegeln (für Pfeile und andere richtungsabhängige Symbole). Von links nach rechts bewirkt es nichts: Stellen Sie oben auf der Seite die Richtung auf RTL, um es zu sehen.",
		},
	},
	presets: {
		filled: "Eigene Farbe",
		uiIcon: "Ein UI-Symbol",
		default: "Standard",
		largeLabelled: "Groß, mit Label",
		directionAware: "Richtungsbewusst",
		small: "Klein",
		lucide: "Aus Lucide",
		tabler: "Aus Tabler",
		phosphor: "Aus Phosphor, zweifarbig",
		spinner: "Ein animierter Spinner",
	},
};
