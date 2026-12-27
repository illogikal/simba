// <address-form> in de. Keys follow address-form.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Adressformular",
	description:
		"Ein Formular, das nach einer Adresse so fragt, wie es das Land tut: dessen Felder, in dessen Reihenfolge, mit dessen Wörtern – und ohne Postleitzahl, wo das Land keine hat.",
	props: {
		countries: {
			description:
				"Welche Länder wählbar sind: Gruppennamen, Ländercodes oder beides. `eu`, `europe,GB,CH`, `US,CA,MX`. Ein einziges Land legt es fest und blendet die Zeile aus.",
		},
		exceptCountries: {
			description: "Länder, die aus dieser Menge entfernt werden. Gruppen und Codes, genau wie bei `countries`.",
		},
		onlyCountries: {
			description:
				"Die Menge auf diese Länder eingrenzen. Weder dies noch `exceptCountries` kann ein Land hinzufügen, das nie dabei war.",
		},
		countryNote: {
			description:
				"Wo steht, welche Länder das Formular annimmt: `field` unter der Länderauswahl, `form` unter dem ganzen Formular, leer für nirgends.",
		},
		except: {
			description: "Auszulassende Felder, kommagetrennt.",
		},
		only: {
			description:
				"Nur diese Felder behalten. Weder dies noch `except` kann ein Feld hinzufügen, das es im Land nicht gibt.",
		},
		errors: {
			description:
				"Meldungen je Feld als `field=message`-Paare. Ein hier genanntes Feld ist ungültig, und die Meldung wird zu dessen Hilfetext.",
		},
		fieldHelp: {
			description: "Hinweise je Feld, gleiche Form. Erscheinen unter einem Feld, wenn es keinen Fehler hat.",
		},
		labels: {
			description: "Beschriftungen je Feld überschreiben, gleiche Form: `postalCode=PLZ`.",
		},
		autocompleteSection: {
			description: "Der Autofill-Abschnitt, für Seiten mit Liefer- und Rechnungsadresse.",
		},
		submitted: {
			description:
				"Gesetzt, sobald ein Absenden versucht wurde: ab dann erscheint jeder Fehler, auch ohne Besuch des Feldes.",
		},
		touched: {
			description: "Welche Felder verlassen wurden, damit ein Fehler so lange wartet.",
		},
		country: {
			description: "Welches Länderlayout gilt, als ISO-Code. Eine Änderung zeichnet das Formular neu.",
		},
		helpText: {
			description: "Ein Hinweis unter dem ganzen Formular.",
		},
		errorText: {
			description:
				"Was gesagt wird, wenn das Formular fehlerhaft ist. Ersetzt den Hinweis, statt sich darunter zu stapeln.",
		},
		label: {
			description: "Die Überschrift über dem Formular.",
		},
		short: {
			description: "Nur was eine Lieferung braucht: die Firmenzeile entfällt.",
		},
		hideCountry: {
			description: "Blendet die Länderzeile aus, wenn das Ziel schon feststeht.",
		},
		size: {
			description: "Wie groß die Felder sind.",
		},
		required: {
			description: "Markiert jedes gezeichnete Feld als Pflichtfeld.",
		},
		disabled: {
			description: "Graut das Formular aus; es nimmt keine Eingaben mehr an.",
		},
		readOnly: {
			description: "Zeigt den Inhalt, ohne ihn änderbar zu machen.",
		},
		validation: {
			description: "Ob die Felder neutral, gültig oder ungültig gezeichnet werden.",
		},
		givenName: {
			description: "Vorname.",
		},
		familyName: {
			description: "Nachname.",
		},
		firstFamilyName: {
			description: "Erster Nachname, in Ländern mit zweien.",
		},
		secondFamilyName: {
			description: "Zweiter Nachname, in Ländern mit zweien.",
		},
		companyName: {
			description: "Firma, wo das Layout des Landes eine Zeile dafür hat.",
		},
		address1: {
			description: "Straße und Hausnummer.",
		},
		address2: {
			description: "Wohnung, Etage oder Zusatz.",
		},
		addressNum: {
			description: "Hausnummer, wo sie getrennt erfragt wird.",
		},
		city: {
			description: "Ort oder Stadt.",
		},
		postalCode: {
			description: "Postleitzahl. Wird in Ländern ohne gar nicht gezeichnet.",
		},
		state: {
			description: "Bundesstaat, wo das Land es so nennt.",
		},
		region: {
			description: "Region, wo das Land es so nennt.",
		},
		province: {
			description: "Provinz, wo das Land es so nennt.",
		},
		prefecture: {
			description: "Präfektur, wie Japan es nennt.",
		},
		republic: {
			description: "Republik, wie Russland es nennt.",
		},
		do: {
			description: "Provinz, wie Korea es nennt.",
		},
		si: {
			description: "Stadt, wie Korea es nennt.",
		},
		gu: {
			description: "Bezirk, wie Korea es nennt.",
		},
		dong: {
			description: "Viertel, wie Korea es nennt.",
		},
	},
	presets: {
		narrowed: "EU, ohne die Inseln",
		noteOnForm: "Hinweis unter dem Formular",
		euOnly: "Nur EU",
		fixed: "Ein Land",
		invalid: "Mit Fehler",
		default: "Standard",
		japan: "Japan",
		britain: "Großbritannien",
		noPostalCode: "Ohne Postleitzahl",
		short: "Kurz",
		known: "Land bekannt",
	},
	events: {
		input: "Wenn sich ein Feld ändert. Das Detail enthält das Feld, seinen Wert und die ganze Adresse.",
	},
};
