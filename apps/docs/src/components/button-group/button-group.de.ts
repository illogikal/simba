// <button-group> in de. Keys follow button-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Schaltflächengruppe",
	description:
		"Die Schaltflächen, mit denen ein Dialog, ein Formular oder eine Karte endet — die, die zusammengehören und als Satz gelesen werden.",
	props: {
		size: {
			description:
				"Größe der Schaltflächen in der Gruppe. S verkleinert auch die Abstände zwischen ihnen; M lässt jeder Schaltfläche ihre eigene Größe.",
		},
		vertical: {
			description: "Stapelt die Schaltflächen in einer Spalte, jede so breit wie die breiteste.",
		},
		alignment: {
			description: "Wo die Schaltflächen sitzen, wenn die Gruppe mehr Platz hat als sie braucht.",
		},
		label: {
			description: "Wofür die Schaltflächen da sind, wird vor ihnen vorgelesen.",
		},
	},
	presets: {
		default: "Standard",
		vertical: "Vertikal",
		end: "Am Ende ausgerichtet",
		compact: "Kompakt",
		large: "Groß",
	},
	slots: {
		default: "Die Schaltflächen.",
	},
	demo: {
		save: "Speichern",
		cancel: "Abbrechen",
	},
};
