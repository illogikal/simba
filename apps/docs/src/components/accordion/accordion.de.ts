// <accordion> in de. Keys follow accordion.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Akkordeon",
	description:
		"Ein Stapel von Abschnitten: je eine Überschrift zum Drücken und das, was sie verbirgt. Die Abschnitte sind seine Kinder und merken sich selbst, ob sie offen sind.",
	props: {
		size: {
			description: "Größe der Überschriften und des Platzes, den sie einnehmen.",
		},
		density: {
			description: "Wie viel Platz jede Überschrift einnimmt. Regular ist Spectrums eigenes Maß.",
		},
		single: {
			description:
				"Das Öffnen eines Abschnitts schließt die anderen — für Listen, in denen man eins nach dem anderen liest.",
		},
		disabled: {
			description: "Nimmt alle Abschnitte außer Betrieb. Ein Abschnitt kann auch allein deaktiviert werden.",
		},
	},
	presets: {
		default: "Standard",
		single: "Eins nach dem anderen",
		compact: "Kompakt",
		spacious: "Großzügig",
		disabled: "Deaktiviert",
	},
	demo: {
		shippingLabel: "Versand",
		shipping: "Kommt in drei Tagen an, auf Wunsch an der Kasse auch schon am nächsten Tag.",
		returnsLabel: "Rückgabe",
		returns: "Dreißig Tage, ohne Nachfragen, solange es im Karton zurückkommt.",
		warrantyLabel: "Garantie",
		warranty: "Zwei Jahre ab Versand, auf Teile und Arbeit.",
	},
	slots: {
		default: "Die Abschnitte als `<AccordionItem>`-Kinder.",
	},
};
