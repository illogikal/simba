// <clickout> in de. Keys follow clickout.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Klick-daneben",
	description:
		"Meldet einer Seite, wenn ein Druck außerhalb dessen landete, was der Tag umschließt — das Stück, das jedes schließbare Ding braucht.",
	props: {
		enabled: {
			description: "Nicht mehr beobachten, ohne die Umhüllung aus der Seite zu nehmen.",
		},
		on: {
			description: "Auf welchen Druck er antwortet: sobald er beginnt, oder erst beim Loslassen.",
		},
		includeBlur: {
			description: "Auch einen Druck in einem anderen Rahmen oder einen Tabwechsel als Druck außerhalb zählen.",
		},
	},
	presets: {
		default: "Standard",
		onClick: "Beim Klick",
		withBlur: "Mit Fokusverlust",
		off: "Aus",
	},
	slots: {
		default: "Woran die Drücke gemessen werden.",
	},
	demo: {
		panel: "Drücke neben mich",
		inside: "Letzter Druck: innen",
		outside: "Letzter Druck: außen",
		waiting: "Noch kein Druck",
		off: "Beobachtet nicht",
	},
};
