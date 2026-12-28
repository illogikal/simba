// <coach-mark> in de. Keys follow coach-mark.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Einführungshinweis",
	description:
		"Die Karte, an der eine Produkttour haltmacht: eine Überschrift, ein Bild, ein paar Worte zu einer Sache auf der Seite und die Schaltflächen, die weiterführen.",
	props: {
		title: {
			description: "Die Überschrift: die eine Sache, um die es an dieser Station geht.",
		},
		step: {
			description: "Die wievielte Station das ist. Wird nur zusammen mit der Gesamtzahl gezeigt.",
		},
		steps: {
			description: "Wie viele Stationen die Tour hat. Wird nur zusammen mit der aktuellen gezeigt.",
		},
		image: {
			description: "Ein Bild oder kurzes Video über den Worten, als URL.",
		},
		imageAlt: {
			description: "Was das Bild zeigt, für alle, die es nicht sehen können.",
		},
		mobile: {
			description:
				"Schmales Layout: Die Schaltflächen dehnen sich, das Menü rückt um — so zeichnet Spectrum es auf dem Telefon.",
		},
		open: {
			description:
				"Ob die Karte oben ist. Eine Tour-Station erscheint, wenn die Tour sie erreicht, und verschwindet wieder.",
		},
		placement: {
			description:
				"Mit einem Anker (dem Element, um das es geht): auf welcher Seite davon die Karte steht. Ohne Platz wechselt sie auf die andere Seite.",
		},
		anchored: {
			description:
				"Die Markierung auf einen Coach-Indikator zeigen lassen, wie bei einer Tour: Die Karte erscheint daneben in der obersten Ebene. Keine Eigenschaft der Markierung: Im Code das Element als anchor übergeben.",
		},
	},
	presets: {
		default: "Standard",
		withImage: "Mit Bild",
		alone: "Für sich allein",
		mobile: "Schmal",
		shut: "Zu",
		pointing: "Auf etwas zeigend",
	},
	slots: {
		menu: "Ein Menü neben der Überschrift, um die Tour zu verlassen oder zu überspringen.",
		footer: "Die Schaltflächen, die die Tour weiterführen.",
		default: "Was diese Station der Tour sagt.",
	},
	demo: {
		body: "Eine lange Liste auf das eingrenzen, was Sie gesucht haben.",
		previous: "Zurück",
		next: "Weiter",
		show: "Hinweis zeigen",
		hide: "Hinweis ausblenden",
	},
};
