// <split-view> in de. Keys follow split-view.en.ts; tools/docs-registry.ts assembles them.
export default {
	demo: {
		pane1: "Navigation",
		pane2: "Inhalt",
		pane3: "Details",
		pane4: "Notizen",
	},
	name: "Geteilte Ansicht",
	description:
		"Zwei bis vier Bereiche mit einer Leiste zwischen je zweien, die den Platz aufteilt. Eine Leiste wird gezogen, um der Seite mehr Raum zu geben, an der gerade gearbeitet wird.",
	props: {
		split: {
			description: "Wie viel Platz der erste Bereich bekommt, in Prozent.",
		},
		min: {
			description: "Das Mindestmaß für den ersten Bereich.",
		},
		max: {
			description: "Das Höchstmaß für den ersten Bereich.",
		},
		vertical: {
			description: "Ein Bereich über dem anderen statt nebeneinander.",
		},
		resizable: {
			description: "Die Leiste lässt sich ziehen. Aus ist sie nur eine Linie zwischen den Bereichen.",
		},
		collapsible: {
			description:
				"Der Bereich auf beiden Seiten der Leiste lässt sich ganz einklappen — durch Ziehen über sein Mindestmaß hinaus oder mit der Eingabetaste. Einklappen gilt für zwei Bereiche: drei oder vier ändern ihre Größe, klappen aber nicht ein.",
		},
		collapsed: {
			description: "Ein Bereich ist eingeklappt.",
		},
		collapsedSide: {
			description: "Welcher Bereich eingeklappt ist: der vor der Leiste oder der dahinter.",
		},
		sizes: {
			description:
				"Ein Prozentwert je Bereich, für drei oder vier davon. Leer teilen sie den Platz gleichmäßig; bei zwei Bereichen gilt stattdessen die Aufteilung.",
		},
		gripper: {
			description: "Die Leiste bekommt einen Griff, damit sie als greifbar erkennbar ist.",
		},
		panes: {
			description: "Wie viele Bereiche diese Vorschau zeigt. Die Ansicht selbst zählt die Kinder, die sie bekommt.",
		},
		label: {
			description: "Wie die Leiste für Screenreader heißt.",
		},
		step: {
			description: "Wie weit eine Pfeiltaste die Leiste bewegt.",
		},
		disabled: {
			description: "Die Leiste lässt sich nicht bewegen.",
		},
	},
	presets: {
		default: "Standard",
		plain: "Nur eine Leiste",
		vertical: "Übereinander",
		collapsible: "Einklappbarer erster Bereich",
		fixed: "Fest",
		three: "Drei Bereiche",
		four: "Vier Bereiche",
	},
	slots: {
		default: "Die Bereiche, der Reihe nach. Zwischen je zweien erscheint eine Leiste, bis zu vier Bereiche.",
	},
	events: {
		input: "Die Leiste bewegt sich, mit ihrer Position.",
		change: "Die Leiste wurde losgelassen — mit ihrer Position und ob ein Bereich eingeklappt ist.",
	},
};
