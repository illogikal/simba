// <date-picker> in de. Keys follow date-picker.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Datumsauswahl",
	description:
		"Ein Feld mit einem Kalender darunter, für einen Tag oder einen Zeitraum. Tage gehen als schlichtes Datum hinein und heraus – ohne Uhrzeit und ohne Zeitzone.",
	props: {
		withTime: {
			description:
				"Fragt neben dem Tag auch eine Uhrzeit ab, in einem Zeitfeld unter dem Kalender. Das Feld zeigt dann beides.",
		},
		time: {
			description:
				"Die Uhrzeit als HH:MM im 24-Stunden-Format. Angezeigt wird sie so, wie die Lesenden es gewohnt sind.",
		},
		endTime: {
			description: "Die Uhrzeit am Ende eines Zeitraums, als HH:MM.",
		},
		required: {
			description:
				"Ein Tag muss gewählt werden. Die Beschriftung bekommt das Sternchen von Spectrum, und das Feld wird als Pflichtfeld vorgelesen.",
		},
		value: {
			placeholder: "2027-03-10",
			description: "Der gewählte Tag.",
		},
		end: {
			placeholder: "2027-03-17",
			description: "Das andere Ende, wenn ein Zeitraum gewählt wird.",
		},
		range: {
			description: "Zwei Tage wählen statt einen.",
		},
		month: {
			description: "Welchen Monat der Kalender zeigt.",
		},
		cursor: {
			description: "Der Tag, auf dem die Pfeiltasten stehen.",
		},
		today: {
			description: "Welcher Tag heute ist. Das Tag setzt es beim Einhängen.",
		},
		min: {
			placeholder: "2027-01-01",
			description: "Der früheste wählbare Tag.",
		},
		max: {
			placeholder: "2027-12-31",
			description: "Der späteste wählbare Tag.",
		},
		locale: {
			placeholder: "de-AT",
			description: "Die Sprache von Monat, Wochentagen und Feld. Leer ist die des Lesers.",
		},
		label: {
			placeholder: "Beginnt",
			description: "Wofür das Feld da ist.",
		},
		placeholder: {
			placeholder: "Tag wählen",
			description: "Was im leeren Feld steht.",
		},
		size: {
			description: "Größe des Feldes.",
		},
		quiet: {
			description: "Lässt den Rahmen bis auf eine Linie darunter weg.",
		},
		disabled: {
			description: "Das Feld lässt sich nicht benutzen und wird von der Tastatur übersprungen.",
		},
		readOnly: {
			description: "Der Tag lässt sich lesen, aber nicht ändern.",
		},
		open: {
			description: "Der Kalender ist offen.",
		},
		validation: {
			description: "Ob der Inhalt geprüft wurde – und wie es ausging.",
		},
		fullWidth: {
			description: "Füllt die Spalte, in der das Feld steht, statt seiner eigenen Breite.",
		},
		pickingEnd: {
			description: "Ob der nächste gewählte Tag das andere Ende des Zeitraums ist statt sein Anfang.",
		},
		hovered: {
			description:
				"Der Tag unter dem Zeiger, solange einem Bereich das andere Ende fehlt – zeigt vorab, was ein Druck nähme.",
		},
		disabledDays: {
			description: "Tage innerhalb der Grenzen, die trotzdem nicht gewählt werden können — die schon belegten.",
		},
		multiple: {
			description: "Nichts für ein Feld: mehrere einzelne Tage zu wählen ist Sache des Kalenders.",
		},
		values: {
			description: "Alle gewählten Tage, was nur ein Kalender mit Mehrfachauswahl nutzt.",
		},
		helpText: {
			description: "Der Text darunter, für das, was die Beschriftung allein nicht sagt.",
		},
		errorText: {
			description: "Was dort stattdessen steht, solange der Wert ungültig ist.",
		},
	},
	presets: {
		dateTime: "Tage und Uhrzeiten",
		required: "Pflichtfeld",
		default: "Standard",
		range: "Ein Zeitraum",
		bounded: "Innerhalb eines Monats",
		german: "Auf Deutsch",
		quiet: "Leise",
		invalid: "Geprüft und falsch",
	},
	events: {
		change:
			"Ein Tag wurde gewählt. Das Detail trägt den Tag und bei einem Zeitraum sein Ende. Mit Uhrzeit enthält das Detail auch die Uhrzeiten, und die Zeitfelder lösen es ebenfalls aus.",
		open: "Der Kalender hat sich geöffnet oder geschlossen.",
	},
	slots: {
		contextualHelp:
			"Eine ContextualHelp (das ⓘ) hinter der Beschriftung, außerhalb von ihr, damit ihre Schaltfläche nicht als Teil des Feldnamens vorgelesen wird.",
	},
};
