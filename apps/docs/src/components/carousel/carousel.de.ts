// <carousel> in de. Keys follow carousel.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Karussell",
	description: "Ein Streifen von Folien, von denen eine zu sehen ist, bewegt per Druck, Wischen oder Zeitgeber.",
	props: {
		index: {
			description: "Welche Folie zu sehen ist, ab 0 gezählt.",
		},
		count: {
			description: "Wie viele Folien es gibt. Das Karussell zählt seine eigenen Kinder.",
		},
		perView: {
			description:
				"Wie viele Folien gleichzeitig zu sehen sind. Mehr als eine macht daraus ein Regal, das sich um je eine Folie weiterschiebt.",
		},
		autoplay: {
			description:
				"Läuft von selbst weiter. Der Zeitgeber hält an, solange der Zeiger darüber ist, die Tastatur darin, oder der Tab im Hintergrund — und startet nie für wen weniger Bewegung erbeten hat.",
		},
		interval: {
			description: "Wie lange jede Folie stehen bleibt, in Millisekunden.",
		},
		motion: {
			description:
				"Wie sich das Karussell bewegt, wenn es sich selbst bewegt. Schrittweise hält jede Folie an und geht dann zur nächsten; fortlaufend hört nie auf und lässt den Streifen gleichmäßig vorbeiziehen, wie eine Reihe von Logos.",
		},
		speed: {
			description:
				"Wie lange eine Folienbreite Bewegung dauert. 0 überlässt den Schritt dem sanften Scrollen des Browsers; jede andere Zahl ist die Dauer der Bewegung — größer heißt also langsamer.",
		},
		loop: {
			description: "Über das Ende hinaus geht es wieder von vorne los.",
		},
		arrows: {
			description: "Die Pfeile an beiden Seiten.",
		},
		dots: {
			description: "Die Punktreihe darunter.",
		},
		label: {
			description: "Wofür das Karussell da ist, für wen ihm allein begegnet.",
		},
		previousLabel: {
			description: "Wie der Pfeil zurück heißt.",
		},
		nextLabel: {
			description: "Wie der Pfeil vorwärts heißt.",
		},
	},
	presets: {
		default: "Standard",
		shelf: "Drei auf einmal",
		autoplay: "Läuft von selbst",
		drifting: "Zieht vorbei",
		slowStep: "Langsamerer Schritt",
		bare: "Ohne Pfeile",
	},
	slots: {
		default: "Die Folien.",
	},
	events: {
		change: "Eine andere Folie kam ins Bild, per Druck, Wischen oder Zeitgeber. Das Detail trägt welche.",
	},
	demo: {
		slide: "Folie",
	},
};
