// <miller-columns> in de. Keys follow miller-columns.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Miller-Spalten",
	description:
		"Ein Baum, seitwärts begangen: Jede Spalte zeigt, was die in der Spalte davor gewählte Zeile enthält, sodass der ganze Weg sichtbar bleibt.",
	props: {
		items: {
			description: "Der Baum: Zeilen mit Zeilen darunter.",
		},
		path: {
			description: "Welche Zeile in jeder Spalte gewählt ist, von links. Wird beim Gehen geschrieben.",
		},
		selected: {
			description:
				"Die angehakten Zeilen, wenn auswählbar. Ein Ordner hakt alles an, was er enthält, und ist selbst nur angehakt, wenn alles darin es ist.",
		},
		label: {
			description: "Wie das Ganze heißt, für Screenreader.",
		},
		selectable: {
			description: "Ein Kreuzchen an jeder Zeile, um mehreres zu wählen statt zu einem zu gehen.",
		},
		columnWidth: {
			description: "Wie breit jede Spalte ist.",
		},
		height: {
			description: "Wie hoch die Spalten sind.",
		},
	},
	presets: {
		default: "Standard",
		selectable: "Mit Kreuzchen",
		narrowColumns: "Schmale Spalten",
		tall: "Hoch",
	},
	events: {
		choose: "Eine Zeile wurde gewählt, mit Spalte, Wert und Pfad.",
		select: "Eine Zeile wurde an- oder abgekreuzt.",
	},
	demo: {
		projects: "Projekte",
		twentySix: "2026",
		twentyFive: "2025",
		music: "Musik",
	},
};
