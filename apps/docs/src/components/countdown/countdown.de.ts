// <countdown> in de. Keys follow countdown.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Countdown",
	description:
		"Wie lange es bis zu einem Zeitpunkt ist, Einheit für Einheit: die Tage bis zum Start, die Minuten bis zum Anpfiff – oder wie lange etwas her ist.",
	props: {
		to: {
			placeholder: "2027-01-01T00:00:00Z",
			description: "Der Zeitpunkt, auf den gezählt wird, als Datum und Uhrzeit.",
		},
		units: {
			placeholder: "days,hours,minutes,seconds",
			description:
				"Welche Einheiten gezeigt werden, durch Kommas getrennt. Was oberhalb der größten übrig bleibt, wird in sie eingerechnet.",
		},
		now: {
			description: "Die Uhr. Das Tag schreibt bei jedem Takt die Zeit hierher.",
		},
		interval: {
			description: "Wie oft es tickt, in Millisekunden.",
		},
		countUp: {
			description: "Nach dem Zeitpunkt weiterzählen, wie lange er her ist.",
		},
		agoWord: {
			description: "Das Wort hinter den Zahlen, sobald der Zeitpunkt vorbei ist („3 Tage her“).",
		},
		pad: {
			description: "Jede Zahl auf zwei Stellen auffüllen.",
		},
		labels: {
			description: "Die Einheit unter jeder Zahl zeigen.",
		},
		locale: {
			placeholder: "de-AT",
			description: "Die Sprache der Einheitennamen. Leer ist die des Lesers.",
		},
		running: {
			description: "Die Uhr läuft. Ausschalten hält die Zahlen an.",
		},
	},
	presets: {
		default: "Standard",
		short: "Stunden, Minuten, Sekunden",
		long: "Jahre und Monate",
		bare: "Nur Zahlen",
	},
	events: {
		finish: "Der Zeitpunkt ist da. Das Detail trägt den Zeitpunkt.",
	},
};
