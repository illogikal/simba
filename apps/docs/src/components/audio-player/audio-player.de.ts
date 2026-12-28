// <audio-player> in de. Keys follow audio-player.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Audio-Player",
	description:
		"Spielt einen Ton ab, mit den Bedienelementen dazu: Wiedergabe und Pause, Fortschrittsregler, Uhr, Lautstärke und Tempo.",
	props: {
		src: {
			description:
				"Der abzuspielende Ton. Alles, was ein Audio-Element laden kann: eine Datei, ein Stream, eine Daten-URI.",
		},
		label: {
			description:
				"Was gerade läuft, über den Bedienelementen. Entfällt, wenn es nichts zu sagen gibt. Oder einen eigenen Ton auf das Feld darunter ziehen: Er wird nur auf dieser Seite abgespielt, nicht hochgeladen und nicht gespeichert.",
		},
		size: {
			description: "Größe des Players und seiner Schrift.",
		},
		download: {
			description: "Bietet den Ton neben den übrigen Bedienelementen zum Download an.",
		},
		loop: {
			description: "Beginnt am Ende von vorn.",
		},
		autoplay: {
			description: "Startet, sobald der Ton abspielbar ist. Ein Browser erlaubt das nur stummgeschaltet.",
		},
		disabled: {
			description: "Die Bedienelemente sind da, lassen sich aber nicht bedienen.",
		},
		playing: {
			description: "Ob der Ton läuft. Die Wiedergabetaste meldet sich hier zurück.",
		},
		muted: {
			description: "Ob der Ton stummgeschaltet ist. Die eingestellte Lautstärke bleibt erhalten.",
		},
		volume: {
			description: "Wie laut, von 0 bis 1.",
		},
		rate: {
			description: "Wie schnell abgespielt wird. 1 ist wie aufgenommen.",
		},
		waveform: {
			description:
				"Die Wellenform des Tons über dem Suchregler zeichnen, den schon gespielten Teil in der Akzentfarbe. Ein Klick darauf springt dorthin. Der Ton muss von der Seite geladen werden dürfen (eigene Website oder eine, die es erlaubt).",
		},
	},
	presets: {
		default: "Standard",
		labelled: "Mit Beschriftung",
		large: "Groß",
		disabled: "Deaktiviert",
		waveform: "Mit Wellenform",
	},
};
