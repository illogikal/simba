// <device-mockup> in de. Keys follow device-mockup.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Gerätemodell",
	description:
		"Ein Bildschirmfoto in einem Gerät: ein Browserfenster, ein Telefon oder beides, um eine Arbeit auf einer Seite darüber zu zeigen.",
	props: {
		kind: {
			description: "In welchem Gerät der Bildschirm gezeigt wird.",
		},
		screen: {
			placeholder: "/images/screen.svg",
			description: "Das Bild im Browserfenster.",
		},
		phoneScreen: {
			placeholder: "/images/screen-small.svg",
			description: "Das Bild im Telefon.",
		},
		url: {
			placeholder: "simba.dev",
			description: "Was in der Adresszeile steht.",
		},
		alt: {
			description: "Was ein Screenreader über die Bilder erfährt. Ohne das sind sie Zierde und werden übergangen.",
		},
		shadow: {
			description: "Hebt die Geräte mit einem Schatten von der Seite ab.",
		},
		wide: {
			description: "Ein breiteres Browserfenster für ein Bild, das Platz braucht.",
		},
	},
	presets: {
		default: "Standard",
		phone: "Telefon",
		both: "Beides",
		flat: "Ohne Schatten",
	},
	demo: {
		page: "Hier steht deine Seite",
		app: "Hier steht deine App",
	},
	slots: {
		browser: "Was das Browserfenster zeigt, anstelle eines Bildes.",
		phone: "Was das Telefon zeigt, anstelle eines Bildes.",
	},
};
