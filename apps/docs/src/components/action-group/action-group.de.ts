// <action-group> in de. Keys follow action-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Aktionsgruppe",
	description:
		"Eine Reihe — oder Spalte — von Aktionsschaltflächen, die zusammengehören: eine Symbolleiste. Die Schaltflächen sind ihre Kinder und behalten ihren eigenen Zustand; die Gruppe ordnet sie an, benennt das Ganze und lässt die Pfeiltasten zwischen ihnen wechseln.",
	props: {
		emphasized: {
			description:
				"Jeder Button der Gruppe zeigt seinen ausgewählten Zustand in der Akzentfarbe, als hätte jeder `emphasized`.",
		},
		static: {
			description:
				"Jeder Button der Gruppe in Spectrums statischem Weiß oder Schwarz, für eine Werkzeugleiste auf einem Foto oder einem farbigen Banner. Ein Button mit eigenem `static` behält es.",
		},
		iconOnly: {
			description: "Jeder Button zeigt nur sein Symbol; seine Beschriftung bleibt sein zugänglicher Name.",
		},
		disabled: {
			description: "Deaktiviert alle Buttons der Gruppe auf einmal.",
		},
		label: {
			description:
				"Der zugängliche Name der Gruppe. Eine Symbolleiste aus Symbolschaltflächen sagt ohne ihn nichts über sich aus.",
		},
		size: {
			description: "Größe der Abstände in der Gruppe. Geben Sie den Schaltflächen dieselbe Größe.",
		},
		role: {
			description:
				"Eine Symbolleiste ist ein Satz von Bedienelementen und reagiert auf die Pfeiltasten; eine Gruppe ist ein einfacher Behälter.",
		},
		vertical: {
			description: "Stapelt die Schaltflächen als Spalte statt als Reihe.",
		},
		compact: {
			description: "Fügt die Schaltflächen zu einer gemeinsamen Kontur ohne Lücken zusammen.",
		},
		quiet: {
			description: "Lässt den Hintergrund der Schaltflächen weg, bis der Zeiger darauf liegt.",
		},
		justified: {
			description: "Dehnt die Schaltflächen auf die volle Breite.",
		},
		showLabels: {
			description:
				"Zeigt neben den Symbolen auch den Text der Schaltflächen. Ein Regler für diese Vorschau, keine Eigenschaft der Gruppe — jede Schaltfläche entscheidet das mit `hideLabel` selbst.",
		},
		tooltips: {
			description:
				"Eine Schaltfläche nur mit Symbol zeigt ihre Beschriftung als Tooltip bei Hover und Fokus. Aus für eine Seite mit eigenen Tooltips.",
		},
		overflow: {
			description:
				"Eine zu schmale Zeile legt die Schaltflächen vom Ende her in ein Mehr-Menü, statt umzubrechen. Die Demo ist dabei auf 200 px begrenzt.",
		},
		moreLabel: {
			description: "Wie das Mehr-Menü heißt. Leer ist simbas eigenes Wort, in der Sprache der Seite.",
		},
	},
	presets: {
		default: "Standard",
		compact: "Kompakt",
		quiet: "Zurückhaltend",
		vertical: "Vertikal",
		justified: "Gestreckt",
		withText: "Mit Text",
		withTextCompact: "Mit Text, kompakt",
		overflow: "In Mehr eingeklappt",
	},
	demo: {
		bold: "Fett",
		italic: "Kursiv",
		underline: "Unterstrichen",
	},
	slots: {
		default: "Die Schaltflächen der Gruppe, jede mit gesetztem `item`.",
	},
};
