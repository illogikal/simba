// <picker-button> in de. Keys follow picker-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Auswahlschaltfläche",
	description:
		"Die kleine Schaltfläche am Ende eines Feldes, die öffnet, woraus das Feld wählt — die Liste einer Combobox, der Kalender einer Datumsauswahl, das Menü einer Auswahl.",
	props: {
		size: {
			description: "Größe der Schaltfläche, passend zum Feld, an dem sie sitzt.",
		},
		position: {
			description:
				"An welcher Kante eines Feldes sie sitzt. Eigenständig ist die Schaltfläche allein, mit Rundungen ringsum.",
		},
		icon: {
			description:
				"Das Zeichen darin: chevron oder calendar, beide von der Komponente gezeichnet, oder der Name eines zu ladenden Workflow-Symbols.",
		},
		label: {
			description:
				"Worte neben dem Zeichen, für eine Schaltfläche, die selbst eine Auswahl ist und nicht das Ende eines Feldes.",
		},
		quiet: {
			description: "Kein Rahmen und kein Hintergrund, bis der Zeiger darauf liegt.",
		},
		rounded: {
			description: "Rundungen ringsum, für eine Schaltfläche ohne Feld daneben.",
		},
		open: {
			description: "Ob das Geöffnete zu sehen ist. Zeichnet den gedrückten Zustand.",
		},
		invalid: {
			description: "Mit dem zugehörigen Feld stimmt etwas nicht.",
		},
		disabled: {
			description: "Kann nicht gedrückt werden.",
		},
		focusable: {
			description:
				"Die Schaltfläche nimmt die Tastatur. Aus in einem Feld, wo das Feld sie nimmt und die Pfeiltasten die Liste öffnen.",
		},
	},
	presets: {
		default: "Standard",
		calendar: "Kalenderzeichen",
		withLabel: "Mit Worten",
		quietOpen: "Leise, offen",
	},
	events: {
		click: "Die Schaltfläche wurde gedrückt.",
	},
};
