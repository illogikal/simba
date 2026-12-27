// <coach-indicator> in de. Keys follow coach-indicator.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Hinweisring",
	description: "Die pulsierenden Ringe, die auf das zeigen, wovon ein Hinweis spricht.",
	props: {
		ownColor: {
			description: "Eine eigene Farbe der Seite für die Ringe statt der der Variante.",
		},
		variant: {
			description: "Mit dem Thema gefärbt, oder fest hell bzw. dunkel für eine Fläche, die ihm nicht folgt.",
		},
		quiet: {
			description: "Ein einzelner ruhiger Ring statt dreier, die pulsieren.",
		},
		label: {
			description: "Worauf die Ringe zeigen. Leer gelassen gelten sie als Dekoration.",
		},
	},
	presets: {
		ownColor: "Eine eigene Farbe",
		default: "Standard",
		quiet: "Leise",
		danger: "Gefahr",
		light: "Hell",
	},
};
