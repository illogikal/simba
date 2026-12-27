// <illustrated-message> in de. Keys follow illustrated-message.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Illustrierte Meldung",
	description:
		"Eine Zeichnung, eine Zeile mit dem, was passiert ist, und eine Zeile mit dem, was nun zu tun ist. Für eine leere Liste, eine Suche ohne Treffer oder eine Seite, die es nicht gibt.",
	props: {
		heading: {
			description: "Die Zeile mit dem, was passiert ist.",
		},
		description: {
			description: "Die Zeile mit dem, was nun zu tun ist.",
		},
		illustration: {
			description: "Welche Zeichnung gezeigt wird. Mit „none“ kommt eine eigene in den Illustrations-Slot.",
		},
		cta: {
			description: "Unter dem Text Platz für eine Schaltfläche lassen.",
		},
	},
	presets: {
		default: "Standard",
		noResults: "Nichts gefunden",
		error: "Verschwunden",
		wordsOnly: "Nur Text",
	},
	slots: {
		default: "Die Zeile mit dem, was zu tun ist, wenn sie nicht als `description` übergeben wird.",
		illustration: "Eine eigene Zeichnung anstelle der mitgelieferten.",
		heading: "Die Zeile mit dem, was passiert ist, wenn sie nicht als `heading` übergeben wird.",
		cta: "Die Schaltfläche unter dem Text. Braucht `cta`.",
	},
};
