// <skeleton> in de. Keys follow skeleton.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Platzhalter",
	description:
		"Graue Formen, wo beim Laden Inhalt erscheinen wird, damit die Seite ihre Form behält und nichts springt, wenn der Inhalt kommt.",
	props: {
		variant: {
			description: "Wofür die Formen stehen: Textzeilen, Tabellenzeilen oder Karten nebeneinander.",
		},
		count: {
			description: "Wie viele Zeilen oder Karten.",
		},
		label: {
			description:
				"Was geladen wird, einmal für einen Screenreader vorgelesen. Die Formen selbst werden nicht vorgelesen.",
		},
		animated: {
			description:
				"Die Formen pulsieren. Für Leser, die in ihrem System weniger Bewegung eingestellt haben, bleiben sie still.",
		},
	},
	presets: {
		default: "Standard",
		table: "Tabellenzeilen",
		cards: "Karten",
		still: "Unbewegt",
	},
};
