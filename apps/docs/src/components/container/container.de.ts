// <container> in de. Keys follow container.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Container",
	description:
		"Hält Inhalte auf lesbarer Breite, mit Abstand zu beiden Seiten. S ist eine Lesespalte, M eine Seite mit Formularen, L eine Seite mit Tabellen – oder eine eigene Breite.",
	props: {
		size: {
			description: "Wie breit der Inhalt werden darf.",
		},
		maxWidth: {
			description: "Eine eigene Breite statt der Größe: eine CSS-Länge oder Pixel.",
		},
		padding: {
			description: "Abstand zu beiden Seiten – alles, was ein schmales Fenster bekommt.",
		},
		centered: {
			description: "In der Mitte statt am Anfang.",
		},
	},
	presets: {
		default: "Breite Seite",
		reading: "Lesespalte",
		own: "Eigene Breite",
	},
	slots: {
		default: "Der Seiteninhalt.",
	},
	demo: {
		content: "Inhalt",
	},
};
