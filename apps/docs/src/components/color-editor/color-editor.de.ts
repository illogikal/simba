// The words the docs site shows for <color-editor>. Assembled by tools/docs-registry.ts.
export default {
	name: "Farbeditor",
	description:
		"Die Teile eines Farbwählers, direkt auf der Seite: die eigenen Farben der Seite, die zuletzt verwendeten, ein Quadrat mit Farbtonregler oder Ring, ein Alpha-Regler, eine Pipette und die Wahl des Farbraums. Ein Farbfeld öffnet einen davon im Popover.",
	props: {
		value: {
			description: "Die Farbe, in jeder CSS-Schreibweise; nach der Wahl im gewählten Format geschrieben.",
		},
		label: {
			description: "Wofür die Farbe ist, wird mit der Gruppe vorgelesen.",
		},
		colorSpace: {
			description: "In welchem Farbraum Quadrat und Regler arbeiten.",
		},
		format: {
			description: "Wie eine gewählte Farbe geschrieben wird.",
		},
		variant: {
			description: "Ein Regler unter dem Quadrat für den Farbton (area) oder ein Ring darum (wheel).",
		},
		alpha: {
			description: "Ob die Farbe durchscheinend sein darf. Aus, gibt es keinen Alpha-Regler.",
		},
		palette: {
			description: "Die eigenen Farben der Seite, zuerst angeboten: eine pro Zeile oder durch Kommas getrennt.",
		},
		spacePicker: {
			description: "Den Farbraum vom Leser ändern lassen.",
		},
		eyedropper: {
			description:
				"Eine Schaltfläche, die eine Farbe von irgendwo auf dem Bildschirm übernimmt. Nur dort gezeigt, wo der Browser das kann (Chrome und Edge).",
		},
		recent: {
			description: "Die hier gewählten Farben merken und erneut anbieten, die neueste zuerst. Nur im Speicher.",
		},
		recentColors: {
			description: "Die gemerkten Farben, die neueste zuerst. Eine Seite kann sie füllen, um sie mitzunehmen.",
		},
		recentLimit: {
			description: "Wie viele zuletzt verwendete Farben gemerkt werden.",
		},
		size: {
			description: "Wie breit das Quadrat ist.",
		},
		disabled: {
			description: "Sichtbar, aber nichts kann gewählt werden.",
		},
	},
	events: {
		change:
			"Eine Farbe wurde gewählt: Quadrat oder Regler losgelassen, ein Farbfeld gedrückt oder die Pipette benutzt.",
		input: "Die Farbe, während Quadrat oder Regler noch bewegt werden.",
	},
	presets: {
		default: "Standard",
		wheel: "Ein Ring für den Farbton",
		palette: "Mit Farben zur Hand",
		recent: "Zuletzt verwendete Farben",
		oklch: "In OKLCH",
		opaque: "Ohne Transparenz",
		disabled: "Deaktiviert",
	},
};
