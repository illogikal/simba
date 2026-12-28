// <data-picker> in de. Keys follow data-picker.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Datenauswahl",
	description:
		"Ein Kombinationsfeld mit bereits vorhandener Liste – Länder, US-Bundesstaaten, Zeitzonen – über eigene Props eingegrenzt und sortiert, statt die Optionen auszuschreiben.",
	props: {
		kind: {
			description: "Woher die Zeilen kommen.",
		},
		only: {
			description: 'Nur diese behalten, nach Wert: "US,CA,MX". Leer bedeutet alle.',
		},
		except: {
			description: "Diese entfernen, nach Wert. Wird nach `only` angewendet und gewinnt daher immer.",
		},
		first: {
			description: "Diese nach oben heften, in der angegebenen Reihenfolge, über jede Überschrift.",
		},
		sections: {
			description: "Die eigenen Überschriften der Liste zeichnen, sofern vorhanden.",
		},
		locale: {
			description: "In welcher Sprache benannt wird. Leer bedeutet die der Seite.",
		},
		icons: {
			description:
				"Das eigene Icon des Pakets in jeder Zeile und im Feld zeigen, wo es eines hat: die Flagge des Landes bei Ländern und Vorwahlen, die des ausgebenden Landes bei Währungen. Die Flaggen brauchen registerIconSets() aus simba/icon-sets.",
		},
		names: {
			description:
				"Wie Sprachen benannt werden: in der Sprache der Seite (page), jede in ihrer eigenen (own: Deutsch, 日本語) oder beides (both: Español — Spanisch). Immer in der Reihenfolge der Seite. Andere Listen ignorieren es.",
		},
	},
	presets: {
		default: "Alle Länder",
		pinned: "Die üblichen zuerst",
		narrowed: "Nur einige Länder",
		states: "Bundesstaaten, gruppiert",
		zones: "Zeitzonen, gruppiert",
		multiple: "Mehrere Länder",
		dialing: "Ländervorwahl",
		plain: "Ohne Flaggen",
		money: "Währung",
		languages: "Sprachen in ihren eigenen Namen",
	},
	events: {
		input: "Während im Feld getippt wird.",
		change: "Sobald eine Zeile gewählt wurde.",
	},
};
