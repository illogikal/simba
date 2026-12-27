// <page-header> in de. Keys follow page-header.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Seitenkopf",
	description:
		"Der Titel einer Seite, eine Zeile, wozu sie dient, und ihre Aktionen in derselben Zeile. Die Aktionen rutschen unter den Titel, wenn der Kopf – nicht das Fenster – zu schmal wird.",
	props: {
		heading: {
			description: "Der Titel der Seite.",
		},
		description: {
			description: "Ein, zwei Sätze unter dem Titel.",
		},
		level: {
			description: "Welche Überschriftenebene sie in der Gliederung ist; der Titel der Seite ist ihre h1.",
		},
		size: {
			description: "Wie groß der Titel ist, in der Überschriftenskala von Spectrum.",
		},
		divider: {
			description: "Eine Linie unter dem ganzen Kopf, zwischen ihm und der Seite.",
		},
	},
	presets: {
		default: "Mit Aktion",
		divider: "Mit Trennlinie",
		small: "Abschnittsgröße",
	},
	slots: {
		actions: "Schaltflächen für das, was auf der Seite möglich ist, am Ende der Titelzeile.",
		default: "Alles unter dem ganzen Kopf: Brotkrumen, Tabs.",
	},
	demo: {
		action: "Verfassen",
	},
};
