// <tray> in de. Keys follow tray.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Ablage",
	description:
		"Ein Bereich, der vom unteren Fensterrand über die abgedunkelte Seite gleitet, für das, was auf großen Bildschirmen ein Popover oder Dialog enthielte: ein Menü, eine Auswahl, ein kurzes Formular. Im Hochformat so breit wie das Fenster, im Querformat 375 px.",
	props: {
		label: {
			description: "Wie die Ablage für Screenreader heißt. Eine Überschrift im Inhalt benennt sie besser.",
		},
		dismissable: {
			description: "Ein Klick auf die abgedunkelte Seite schließt sie.",
		},
		dismissOnEscape: {
			description: "Escape schließt sie.",
		},
		open: {
			description: "Ob sie angezeigt wird.",
		},
	},
	presets: {
		default: "Standard",
		mustAnswer: "Muss beantwortet werden",
	},
	events: {
		close: "Sie ging zu, durch Escape, einen Klick auf die Seite oder weil die Seite open setzte.",
	},
	slots: {
		default: "Was die Ablage enthält.",
	},
	demo: {
		open: "Ablage öffnen",
		heading: "Sortieren nach",
		name: "Name",
		date: "Änderungsdatum",
		size: "Größe",
	},
};
