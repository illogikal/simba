// <well> in de. Keys follow well.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Mulde",
	description:
		"Ein ruhiger Rahmen, der etwas von der Seite drumherum absetzt: ein Codebeispiel, eine Vorschau, einen Player.",
	props: {
		padding: {
			description:
				"Wie viel Platz der Rahmen um seinen Inhalt lässt. Keiner ist für Inhalt, der seinen eigenen mitbringt.",
		},
		label: {
			description:
				"Was der gerahmte Inhalt ist, vorgelesen als benannter Bereich. Leer lässt den Rahmen Dekoration sein.",
		},
	},
	presets: {
		default: "Standard",
		noPadding: "Ohne Innenabstand",
		region: "Ein benannter Bereich",
	},
	slots: {
		default: "Was die Mulde einrahmt.",
	},
	demo: {
		text: "In eine Mulde passt alles: ein Codebeispiel, eine Vorschau, ein Player.",
	},
};
