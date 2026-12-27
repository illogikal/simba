// <visually-hidden> in de. Keys follow visually-hidden.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Visuell verborgen",
	description:
		"Text, den ein Screenreader vorliest und die Seite nicht zeigt: der Name einer Spalte über Kästchen, was ein Symbol tut. Mit focusable erscheint er, sobald Tab ihn erreicht – wie ein Sprunglink.",
	props: {
		focusable: {
			description: "Sichtbar, solange etwas darin den Tastaturfokus hat: ein Link „Zum Inhalt springen“.",
		},
	},
	slots: {
		default: "Der zu verbergende Text oder Link.",
	},
	presets: {
		default: "Verborgener Text",
		skipLink: "Sprunglink",
	},
	demo: {
		note: "Hier ist nichts zu sehen, aber ein Screenreader liest „Drei neue Nachrichten“.",
		hidden: "Drei neue Nachrichten",
		tab: "Drücke Tab: Der Link darunter erscheint, solange er den Fokus hat.",
		skip: "Zum Inhalt springen",
	},
};
