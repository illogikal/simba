// <link> in de. Keys follow link.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Link",
	description:
		"Ein paar Wörter im laufenden Text, die irgendwohin führen. Ein Link in diese App übernimmt der Router, die Seite lädt also nicht neu; alles andere ist ein gewöhnlicher Anker.",
	props: {
		label: {
			description: "Die Wörter, die der Link sind.",
		},
		href: {
			description: "Wohin er führt.",
		},
		target: {
			description: "In welchem Fenster er öffnet. _blank öffnet einen neuen Tab, der Link bekommt dann rel=noopener.",
		},
		download: {
			description: "Die Datei unter diesem Namen speichern statt öffnen.",
		},
		variant: {
			description: "Blau oder in der Farbe des umgebenden Textes.",
		},
		treatment: {
			description: "Weiß oder schwarz, unabhängig vom Thema — für einen Link auf einem Bild.",
		},
		quiet: {
			description: "Keine Unterstreichung, bis der Zeiger darauf liegt. Nicht für einen Link mitten im Text.",
		},
		active: {
			description: "Das ist die Seite, auf der man gerade ist.",
		},
		disabled: {
			description: "Abgeschaltet: der richtige Text, aber kein Tabstopp und keine Wirkung bei Enter.",
		},
	},
	presets: {
		default: "Standard",
		inText: "Im Fließtext",
		quiet: "Leise",
		external: "Andere Seite",
		current: "Aktuelle Seite",
		disabled: "Abgeschaltet",
	},
	slots: {
		default: "Die Wörter, wenn sie nicht als `label` übergeben werden.",
	},
};
