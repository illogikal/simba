// <quick-actions> in de. Keys follow quick-actions.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Schnellaktionen",
	description:
		"Die kleine Schaltflächenleiste, die über einem Objekt erscheint — einer Karte, einem Bild, einer Zeile — mit den zwei, drei Dingen, die man damit tut.",
	props: {
		open: {
			description: "Ob die Leiste zu sehen ist. Üblicherweise überlässt die Seite das onHover.",
		},
		onHover: {
			description:
				"Die Leiste zeigen, solange der Zeiger über dem zugehörigen Objekt ist oder etwas darin die Tastatur hat.",
		},
		placement: {
			description: "In welcher Ecke dieses Objekts sie sitzt.",
		},
		label: {
			description: "Wofür der Satz Schaltflächen da ist; wird als Name der Gruppe vorgelesen.",
		},
		overlay: {
			description:
				"Ein Schleier hinter den Schaltflächen — für eine Leiste über einem Bild, auf dem sie sonst keinen Halt hätten.",
		},
		disabled: {
			description: "Gar keine Leiste. Nicht ausgegraut — eine deaktivierte Leiste wird schlicht nicht gezeichnet.",
		},
	},
	presets: {
		default: "Standard",
		bottomStart: "Unten links",
		overlay: "Über einem Bild",
		always: "Immer sichtbar",
	},
	slots: {
		default: "Die Schaltflächen: ActionButton, meist nur mit Symbol und leise.",
	},
	demo: {
		edit: "Bearbeiten",
		delete: "Löschen",
		hover: "Zeiger darüber oder hineintabben",
	},
};
