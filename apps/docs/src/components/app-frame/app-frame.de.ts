// <app-frame> in de. Keys follow app-frame.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "App-Rahmen",
	description:
		"Das Gerüst einer App: Kopf, Navigation an der Seite, die Seite selbst und bei Bedarf Seitenleiste und Fußzeile – jeweils als Landmarke, die ein Screenreader erwartet. Wird der Rahmen – nicht das Fenster – schmal, wird die Navigation zu einem Panel hinter einer Menüschaltfläche.",
	props: {
		stickyHeader: {
			description: "Der Kopf bleibt beim Scrollen oben, die Navigation daneben.",
		},
		navWidth: {
			description: "Wie breit die Navigation neben der Seite ist: eine CSS-Länge oder Pixel.",
		},
		asideWidth: {
			description: "Wie breit die Seitenleiste ist, falls es eine gibt.",
		},
		narrowAt: {
			description:
				"Unter dieser Breite – der des Rahmens – wird die Navigation zu einem Panel hinter einer Menüschaltfläche. Leer: nie.",
		},
		navOpen: {
			description: "Das Panel ist offen (nur schmal).",
		},
		contained: {
			description:
				"Füllt den umgebenden Bereich statt des Fensters – für eine App innerhalb einer Seite; das Panel gleitet nur über den Rahmen.",
		},
		navLabel: {
			description: "Wie die Navigation heißt; wird als Name der Landmarke vorgelesen.",
		},
		menuLabel: {
			description: "Wie die Menüschaltfläche heißt, die sie öffnet.",
		},
	},
	presets: {
		default: "Breit",
		narrow: "Schmal",
		narrowOpen: "Schmal, Menü offen",
	},
	slots: {
		header: "Was oben quer steht: die Marke, Steuerelemente für die ganze App.",
		nav: "Die Navigation an der Seite, meist eine SideNav.",
		default: "Die Seite.",
		aside: "Etwas neben der Seite: Details, Hilfe, Aktivität.",
		footer: "Was unten steht.",
	},
	demo: {
		aside: "Details zur geöffneten Nachricht",
		brand: "Simba Mail",
		sections: "Ordner",
		inbox: "Posteingang",
		sent: "Gesendet",
		drafts: "Entwürfe",
		page: "Hier steht die Seite.",
		footer: "Eine Fußzeile",
	},
};
