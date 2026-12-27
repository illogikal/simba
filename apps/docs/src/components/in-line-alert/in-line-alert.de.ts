// <in-line-alert> in de. Keys follow in-line-alert.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Inline-Meldung",
	description:
		"Eine umrandete Meldung in der Seite selbst, dort, wo es um sie geht — nicht über der Seite wie ein Dialog und nicht in einer Ecke wie ein Toast.",
	props: {
		ownColor: {
			description: "Eine eigene Farbe der Seite für Rahmen und Symbol statt der der Variante.",
		},
		footerButtons: {
			description: "Zwei eigene Schaltflächen unter den Text setzen, anstelle der Entfernen-Schaltfläche.",
		},
		header: {
			description: "Die fette Zeile oben.",
		},
		content: {
			description: "Was sie zu sagen hat.",
		},
		variant: {
			description: "Worum es geht: eine Nachricht, etwas Gelungenes, etwas zu Beachtendes oder ein Fehler.",
		},
		live: {
			description:
				"Wie ein Screenreader davon erfährt. Bei einer Meldung, die von Anfang an da ist, bleibt es bei „none“.",
		},
		dismissible: {
			description: "Unter dem Text eine Schaltfläche zeichnen, die die Meldung entfernt.",
		},
		dismissLabel: {
			description: "Wie diese Schaltfläche heißt.",
		},
		dismissed: {
			description: "Die Meldung wurde entfernt und zeichnet nichts mehr.",
		},
	},
	presets: {
		ownColor: "Eine eigene Farbe",
		buttonsOfYourOwn: "Eigene Schaltflächen",
		default: "Standard",
		positive: "Hat geklappt",
		negative: "Ist schiefgegangen",
		notice: "Gut zu wissen",
		dismissible: "Entfernbar",
	},
	demo: {
		later: "Später",
		plans: "Tarife ansehen",
	},
	slots: {
		default: "Was sie zu sagen hat, wenn es nicht als `content` übergeben wird.",
		header: "Die Zeile oben, wenn sie nicht als `header` übergeben wird.",
		footer: "Eigene Schaltflächen unter dem Text anstelle der Entfernen-Schaltfläche.",
	},
	events: {
		dismiss: "Die Meldung wurde über ihre Schaltfläche entfernt.",
	},
};
