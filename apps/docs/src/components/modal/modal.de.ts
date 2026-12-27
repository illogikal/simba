// <modal> in de. Keys follow modal.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Modal",
	description:
		"Der Kasten, der über der abgedunkelten Seite erscheint, mit beliebigem Inhalt. Ein Dialog ist der Kasten mit Überschrift und Schaltflächen; dies ist der Rahmen für eigenen Inhalt.",
	props: {
		open: {
			description: "Ob der Kasten offen ist.",
		},
		size: {
			description: "Wie viel vom Fenster er einnimmt. Die letzten beiden füllen es.",
		},
		label: {
			description: "Wie der Kasten heißt, für Screenreader.",
		},
		dismissable: {
			description: "Ein Druck auf die abgedunkelte Seite schließt ihn.",
		},
		dismissOnEscape: {
			description: "Escape schließt ihn. Aus, wenn etwas beantwortet werden muss.",
		},
		responsive: {
			description: "Auf Telefongröße den Bildschirm füllen statt in der Mitte zu schweben.",
		},
	},
	presets: {
		cannotEscape: "Escape schließt nicht",
		default: "Standard",
		large: "Groß, schließbar",
		fullscreen: "Fensterfüllend",
	},
	slots: {
		default: "Was in den Kasten kommt.",
	},
	events: {
		close: "Der Kasten ist weg — per Escape, per Druck daneben oder auf Befehl.",
	},
	demo: {
		open: "Öffnen",
		close: "Schließen",
		heading: "Tarif wählen",
		text: "Alles aus Standard, plus das, worum Sie gebeten haben.",
	},
};
